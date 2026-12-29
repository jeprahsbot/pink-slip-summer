(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ru="171",bp=0,sh=1,Ep=2,ed=1,Ua=2,Ri=3,gi=0,en=1,Ct=2,ss=0,ir=1,ya=2,rh=3,oh=4,wp=5,vs=100,Tp=101,Ap=102,Rp=103,Cp=104,Pp=200,Lp=201,Ip=202,Dp=203,sl=204,rl=205,Np=206,Up=207,Fp=208,Op=209,Bp=210,zp=211,kp=212,Gp=213,Hp=214,ol=0,al=1,cl=2,cr=3,ll=4,ul=5,hl=6,fl=7,ou=0,Vp=1,Wp=2,Ni=0,Xp=1,qp=2,Yp=3,Kp=4,jp=5,Zp=6,Fa=7,ah="attached",$p="detached",td=300,lr=301,ur=302,Ma=303,dl=304,Oa=306,Oi=1e3,Qi=1001,Sa=1002,_n=1003,nd=1004,kr=1005,gn=1006,ua=1007,zn=1008,Bi=1009,id=1010,sd=1011,Jr=1012,au=1013,bs=1014,ei=1015,As=1016,cu=1017,lu=1018,hr=1020,rd=35902,od=1021,ad=1022,kn=1023,cd=1024,ld=1025,sr=1026,fr=1027,uu=1028,hu=1029,ud=1030,fu=1031,du=1033,ha=33776,fa=33777,da=33778,pa=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,vl=37492,yl=37496,Ml=37808,Sl=37809,bl=37810,El=37811,wl=37812,Tl=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Ll=37818,Il=37819,Dl=37820,Nl=37821,ma=36492,Ul=36494,Fl=36495,hd=36283,Ol=36284,Bl=36285,zl=36286,Qr=2300,eo=2301,nc=2302,ch=2400,lh=2401,uh=2402,Jp=2500,Qp=0,fd=1,kl=2,e0=3200,pu=3201,mu=0,t0=1,Ji="",Ft="srgb",vn="srgb-linear",ba="linear",St="srgb",Cs=7680,hh=519,n0=512,i0=513,s0=514,dd=515,r0=516,o0=517,a0=518,c0=519,Gl=35044,fh="300 es",Di=2e3,Ea=2001;class vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dh=1234567;const Wr=Math.PI/180,dr=180/Math.PI;function Vn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function l0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function u0(i,e,t){return i!==e?(t-i)/(e-i):0}function Xr(i,e,t){return(1-t)*i+t*e}function h0(i,e,t,n){return Xr(i,e,1-Math.exp(-t*n))}function f0(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function d0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function p0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function m0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function g0(i,e){return i+Math.random()*(e-i)}function x0(i){return i*(.5-Math.random())}function _0(i){i!==void 0&&(dh=i);let e=dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function v0(i){return i*Wr}function y0(i){return i*dr}function M0(i){return(i&i-1)===0&&i!==0}function S0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function b0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E0(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const w0={DEG2RAD:Wr,RAD2DEG:dr,generateUUID:Vn,clamp:Qe,euclideanModulo:gu,mapLinear:l0,inverseLerp:u0,lerp:Xr,damp:h0,pingpong:f0,smoothstep:d0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:x0,seededRandom:_0,degToRad:v0,radToDeg:y0,isPowerOfTwo:M0,ceilPowerOfTwo:S0,floorPowerOfTwo:b0,setQuaternionFromProperEuler:E0,normalize:vt,denormalize:Qn};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,n,s,r,o,a,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],M=s[0],m=s[3],p=s[6],x=s[1],_=s[4],v=s[7],R=s[2],T=s[5],A=s[8];return r[0]=o*M+a*x+c*R,r[3]=o*m+a*_+c*T,r[6]=o*p+a*v+c*A,r[1]=l*M+u*x+h*R,r[4]=l*m+u*_+h*T,r[7]=l*p+u*v+h*A,r[2]=f*M+d*x+g*R,r[5]=f*m+d*_+g*T,r[8]=f*p+d*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(s*l-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ic=new tt;function pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function T0(){const i=to("canvas");return i.style.display="block",i}const ph={};function Zs(i){i in ph||(ph[i]=!0,console.warn(i))}function A0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function R0(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function C0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const mh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){const i={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?ba:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vn]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:St,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}const lt=P0();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class L0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=to("canvas")),Ps.width=e.width,Ps.height=e.height;const n=Ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=to("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let I0=0;class md{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?L0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let D0=0;class Ht extends vr{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=Qi,s=Qi,r=gn,o=zn,a=kn,c=Bi,l=Ht.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Vn(),this.name="",this.source=new md(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oi:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oi:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=td;Ht.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,s=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,v=(d+1)/2,R=(p+1)/2,T=(u+f)/4,A=(h+M)/4,w=(g+m)/4;return _>v&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-M)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class N0 extends vr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ht(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new md(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends N0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gd extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class U0 extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],M=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=M;return}if(h!==M||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*M,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const R=Math.sqrt(_),T=Math.atan2(R,p*x);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}const v=a*x;if(c=c*m+f*v,l=l*m+d*v,u=u*m+g*v,h=h*m+M*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rc=new I,xh=new oi;class an{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Mo.subVectors(this.max,Ar),Ls.subVectors(e.a,Ar),Is.subVectors(e.b,Ar),Ds.subVectors(e.c,Ar),Gi.subVectors(Is,Ls),Hi.subVectors(Ds,Is),ls.subVectors(Ls,Ds);let t=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-ls.z,ls.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,ls.z,0,-ls.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-ls.y,ls.x,0];return!oc(t,Ls,Is,Ds,Mo)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Ls,Is,Ds,Mo))?!1:(So.crossVectors(Gi,Hi),t=[So.x,So.y,So.z],oc(t,Ls,Is,Ds,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mi=[new I,new I,new I,new I,new I,new I,new I,new I],qn=new I,yo=new an,Ls=new I,Is=new I,Ds=new I,Gi=new I,Hi=new I,ls=new I,Ar=new I,Mo=new I,So=new I,us=new I;function oc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);const a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),u=n.dot(us);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const F0=new an,Rr=new I,ac=new I;class xi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);const t=Rr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(ac)),this.expandByPoint(Rr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new I,cc=new I,bo=new I,Vi=new I,lc=new I,Eo=new I,uc=new I;class yr{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(cc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(bo),a=Vi.dot(this.direction),c=-Vi.dot(bo),l=Vi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const M=1/u;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cc).addScaledVector(bo,f),d}intersectSphere(e,t){Si.subVectors(e.center,this.origin);const n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){lc.subVectors(t,e),Eo.subVectors(n,e),uc.crossVectors(lc,Eo);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);const c=a*this.direction.dot(Eo.crossVectors(Vi,Eo));if(c<0)return null;const l=a*this.direction.dot(lc.cross(Vi));if(l<0||c+l>o)return null;const u=-a*Vi.dot(uc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,M,m){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,M,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,g=a*u,M=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-M*l,t[9]=-a*c,t[2]=M-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,g=l*u,M=l*h;t[0]=f+M*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=M+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,g=l*u,M=l*h;t[0]=f-M*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,g=a*u,M=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+M,t[1]=c*h,t[5]=M*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,M=a*l;t[0]=c*u,t[4]=M-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,M=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+M,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,B0)}lookAt(e,t,n){const s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Wi.crossVectors(n,En),Wi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Wi.crossVectors(n,En)),Wi.normalize(),wo.crossVectors(En,Wi),s[0]=Wi.x,s[4]=wo.x,s[8]=En.x,s[1]=Wi.y,s[5]=wo.y,s[9]=En.y,s[2]=Wi.z,s[6]=wo.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],M=n[6],m=n[10],p=n[14],x=n[3],_=n[7],v=n[11],R=n[15],T=s[0],A=s[4],w=s[8],b=s[12],y=s[1],E=s[5],L=s[9],C=s[13],N=s[2],z=s[6],B=s[10],V=s[14],U=s[3],k=s[7],G=s[11],j=s[15];return r[0]=o*T+a*y+c*N+l*U,r[4]=o*A+a*E+c*z+l*k,r[8]=o*w+a*L+c*B+l*G,r[12]=o*b+a*C+c*V+l*j,r[1]=u*T+h*y+f*N+d*U,r[5]=u*A+h*E+f*z+d*k,r[9]=u*w+h*L+f*B+d*G,r[13]=u*b+h*C+f*V+d*j,r[2]=g*T+M*y+m*N+p*U,r[6]=g*A+M*E+m*z+p*k,r[10]=g*w+M*L+m*B+p*G,r[14]=g*b+M*C+m*V+p*j,r[3]=x*T+_*y+v*N+R*U,r[7]=x*A+_*E+v*z+R*k,r[11]=x*w+_*L+v*B+R*G,r[15]=x*b+_*C+v*V+R*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],M=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+M*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],M=e[13],m=e[14],p=e[15],x=h*m*l-M*f*l+M*c*d-a*m*d-h*c*p+a*f*p,_=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,v=u*M*l-g*h*l+g*a*d-o*M*d-u*a*p+o*h*p,R=g*h*c-u*M*c-g*a*f+o*M*f+u*a*m-o*h*m,T=t*x+n*_+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=x*A,e[1]=(M*f*r-h*m*r-M*s*d+n*m*d+h*s*p-n*f*p)*A,e[2]=(a*m*r-M*c*r+M*s*l-n*m*l-a*s*p+n*c*p)*A,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=_*A,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=v*A,e[9]=(g*h*r-u*M*r-g*n*d+t*M*d+u*n*p-t*h*p)*A,e[10]=(o*M*r-g*a*r+g*n*l-t*M*l-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*A,e[12]=R*A,e[13]=(u*M*s-g*h*s+g*n*f-t*M*f-u*n*m+t*h*m)*A,e[14]=(g*a*s-o*M*s-g*n*c+t*M*c+o*n*m-t*a*m)*A,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,M=o*u,m=o*h,p=a*h,x=c*l,_=c*u,v=c*h,R=n.x,T=n.y,A=n.z;return s[0]=(1-(M+p))*R,s[1]=(d+v)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+_)*A,s[9]=(m-x)*A,s[10]=(1-(f+M))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ns.set(s[0],s[1],s[2]).length();const o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);const l=1/r,u=1/o,h=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Di){const c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(a===Di)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ea)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Di){const c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,d=(n+s)*u;let g,M;if(a===Di)g=(o+r)*h,M=-2*h;else if(a===Ea)g=r*h,M=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=M,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ns=new I,Yn=new Oe,O0=new I(0,0,0),B0=new I(1,1,1),Wi=new I,wo=new I,En=new I,_h=new Oe,vh=new oi;class si{constructor(e=0,t=0,n=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vh.setFromEuler(this),this.setFromQuaternion(vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class xu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let z0=0;const yh=new I,Us=new oi,bi=new Oe,To=new I,Cr=new I,k0=new I,G0=new oi,Mh=new I(1,0,0),Sh=new I(0,1,0),bh=new I(0,0,1),Eh={type:"added"},H0={type:"removed"},Fs={type:"childadded",child:null},hc={type:"childremoved",child:null};class Pt extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new I,t=new si,n=new oi,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new tt}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Cr,To,this.up):bi.lookAt(To,Cr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(bi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Pt.DEFAULT_UP=new I(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new I,Ei=new I,fc=new I,wi=new I,Os=new I,Bs=new I,wh=new I,dc=new I,pc=new I,mc=new I,gc=new dt,xc=new dt,_c=new dt;class Bn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),Ei.subVectors(n,t),fc.subVectors(e,t);const o=Kn.dot(Kn),a=Kn.dot(Ei),c=Kn.dot(fc),l=Ei.dot(Ei),u=Ei.dot(fc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return gc.setScalar(0),xc.setScalar(0),_c.setScalar(0),gc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(xc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),Ei.subVectors(e,t),Kn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Os.subVectors(s,n),Bs.subVectors(r,n),dc.subVectors(e,n);const c=Os.dot(dc),l=Bs.dot(dc);if(c<=0&&l<=0)return t.copy(n);pc.subVectors(e,s);const u=Os.dot(pc),h=Bs.dot(pc);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Os,o);mc.subVectors(e,r);const d=Os.dot(mc),g=Bs.dot(mc);if(g>=0&&d<=g)return t.copy(r);const M=d*l-c*g;if(M<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Bs,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return wh.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(wh,a);const p=1/(m+M+f);return o=M*p,a=f*p,t.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ee{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=gu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vc(o,r,e+1/3),this.g=vc(o,r,e),this.b=vc(o,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return lt.fromWorkingColorSpace(sn.copy(this),e),Math.round(Qe(sn.r*255,0,255))*65536+Math.round(Qe(sn.g*255,0,255))*256+Math.round(Qe(sn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(sn.copy(this),t);const n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ft){lt.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,s=sn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Ao);const n=Xr(Xi.h,Ao.h,t),s=Xr(Xi.s,Ao.s,t),r=Xr(Xi.l,Ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Ee;Ee.NAMES=xd;let V0=0;class Pn extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=ir,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ot extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new I,Ro=new he;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}}class _d extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vd extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let W0=0;const Dn=new Oe,yc=new Pt,zs=new I,wn=new an,Pr=new an,Xt=new I;class xt extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?vd:_d)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(wn.min,Pr.min),wn.expandByPoint(Xt),Xt.addVectors(wn.max,Pr.max),wn.expandByPoint(Xt)):(wn.expandByPoint(Pr.min),wn.expandByPoint(Pr.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xt.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(e,l),Xt.add(zs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new I,c[w]=new I;const l=new I,u=new I,h=new I,f=new he,d=new he,g=new he,M=new I,m=new I;function p(w,b,y){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(E),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(E),a[w].add(M),a[b].add(M),a[y].add(M),c[w].add(m),c[b].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let w=0,b=x.length;w<b;++w){const y=x[w],E=y.start,L=y.count;for(let C=E,N=E+L;C<N;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const _=new I,v=new I,R=new I,T=new I;function A(w){R.fromBufferAttribute(s,w),T.copy(R);const b=a[w];_.copy(b),_.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(T,b);const E=v.dot(c[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,E)}for(let w=0,b=x.length;w<b;++w){const y=x[w],E=y.start,L=y.count;for(let C=E,N=E+L;C<N;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),M=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Zt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Th=new Oe,hs=new yr,Co=new xi,Ah=new I,Po=new I,Lo=new I,Io=new I,Mc=new I,Do=new I,Rh=new I,No=new I;class Pe extends Pt{constructor(e=new xt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Mc.fromBufferAttribute(h,e),o?Do.addScaledVector(Mc,u):Do.addScaledVector(Mc.sub(t),u))}t.add(Do)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Co.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Co,Ah)===null||hs.origin.distanceToSquared(Ah)>(e.far-e.near)**2))&&(Th.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,R=_;v<R;v+=3){const T=a.getX(v),A=a.getX(v+1),w=a.getX(v+2);s=Uo(this,p,e,n,l,u,h,T,A,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const x=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Uo(this,o,e,n,l,u,h,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,R=_;v<R;v+=3){const T=v,A=v+1,w=v+2;s=Uo(this,p,e,n,l,u,h,T,A,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const x=m,_=m+1,v=m+2;s=Uo(this,o,e,n,l,u,h,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function X0(i,e,t,n,s,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===gi,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(No);return l<t.near||l>t.far?null:{distance:l,point:No.clone(),object:i}}function Uo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Lo),i.getVertexPosition(l,Io);const u=X0(i,e,t,n,Po,Lo,Io,Rh);if(u){const h=new I;Bn.getBarycoord(Rh,Po,Lo,Io,h),s&&(u.uv=Bn.getInterpolatedAttribute(s,a,c,l,h,new he)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,a,c,l,h,new he)),o&&(u.normal=Bn.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};Bn.getNormal(Po,Lo,Io,f.normal),u.face=f,u.barycoord=h}return u}class $t extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function g(M,m,p,x,_,v,R,T,A,w,b){const y=v/A,E=R/w,L=v/2,C=R/2,N=T/2,z=A+1,B=w+1;let V=0,U=0;const k=new I;for(let G=0;G<B;G++){const j=G*E-C;for(let se=0;se<z;se++){const le=se*y-L;k[M]=le*x,k[m]=j*_,k[p]=N,l.push(k.x,k.y,k.z),k[M]=0,k[m]=0,k[p]=T>0?1:-1,u.push(k.x,k.y,k.z),h.push(se/A),h.push(1-G/w),V+=1}}for(let G=0;G<w;G++)for(let j=0;j<A;j++){const se=f+j+z*G,le=f+j+z*(G+1),H=f+(j+1)+z*(G+1),ee=f+(j+1)+z*G;c.push(se,le,ee),c.push(le,H,ee),U+=6}a.addGroup(d,U,b),d+=U,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){const e={};for(let t=0;t<i.length;t++){const n=pr(i[t]);for(const s in n)e[s]=n[s]}return e}function q0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Y0={clone:pr,merge:hn};var K0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Md extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new I,Ch=new he,Ph=new he;class Yt extends Md{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Ch,Ph),t.subVectors(Ph,Ch)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ks=-90,Gs=1;class Z0 extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yt(ks,Gs,e,t);s.layers=this.layers,this.add(s);const r=new Yt(ks,Gs,e,t);r.layers=this.layers,this.add(r);const o=new Yt(ks,Gs,e,t);o.layers=this.layers,this.add(o);const a=new Yt(ks,Gs,e,t);a.layers=this.layers,this.add(a);const c=new Yt(ks,Gs,e,t);c.layers=this.layers,this.add(c);const l=new Yt(ks,Gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sd extends Ht{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $0 extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ss});r.uniforms.tEquirect.value=t;const o=new Pe(s,r),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=gn),new Z0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class _u{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new _u(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=n}clone(){return new fo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class os extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class bd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gl,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new I;class no{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new no(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vu extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const Lr=new I,Vs=new I,Ws=new I,Xs=new he,Ir=new he,Ed=new Oe,Fo=new I,Dr=new I,Oo=new I,Lh=new he,Sc=new he,Ih=new he;class wd extends Pt{constructor(e=new vu){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bd(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new no(n,3,0,!1)),Hs.setAttribute("uv",new no(n,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Bo(Fo.set(-.5,-.5,0),Ws,o,Vs,s,r),Bo(Dr.set(.5,-.5,0),Ws,o,Vs,s,r),Bo(Oo.set(.5,.5,0),Ws,o,Vs,s,r),Lh.set(0,0),Sc.set(1,0),Ih.set(1,1);let a=e.ray.intersectTriangle(Fo,Dr,Oo,!1,Lr);if(a===null&&(Bo(Dr.set(-.5,.5,0),Ws,o,Vs,s,r),Sc.set(0,1),a=e.ray.intersectTriangle(Fo,Oo,Dr,!1,Lr),a===null))return;const c=e.ray.origin.distanceTo(Lr);c<e.near||c>e.far||t.push({distance:c,point:Lr.clone(),uv:Bn.getInterpolation(Lr,Fo,Dr,Oo,Lh,Sc,Ih,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Bo(i,e,t,n,s,r){Xs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Xs.x-s*Xs.y,Ir.y=s*Xs.x+r*Xs.y):Ir.copy(Xs),i.copy(e),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(Ed)}const Dh=new I,Nh=new dt,Uh=new dt,J0=new I,Fh=new Oe,zo=new I,bc=new xi,Oh=new Oe,Ec=new yr;class Q0 extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zo),this.boundingBox.expandByPoint(zo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zo),this.boundingSphere.expandByPoint(zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(s),e.ray.intersectsSphere(bc)!==!1&&(Oh.copy(s).invert(),Ec.copy(e.ray).applyMatrix4(Oh),!(this.boundingBox!==null&&Ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ec)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Nh.fromBufferAttribute(s.attributes.skinIndex,e),Uh.fromBufferAttribute(s.attributes.skinWeight,e),Dh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Uh.getComponent(r);if(o!==0){const a=Nh.getComponent(r);Fh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(J0.copy(Dh).applyMatrix4(Fh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Td extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ba extends Ht{constructor(e=null,t=1,n=1,s,r,o,a,c,l=_n,u=_n,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bh=new Oe,em=new Oe;class yu{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:em;Bh.multiplyMatrices(a,t[r]),Bh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new yu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ba(t,e,e,kn,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Td),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Hl extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new Oe,zh=new Oe,ko=[],kh=new an,tm=new Oe,Nr=new Pe,Ur=new xi;class Fi extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),kh.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(kh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Ur.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),zh.multiplyMatrices(n,qs),Nr.matrixWorld=zh,Nr.raycast(e,ko);for(let o=0,a=ko.length;o<a;o++){const c=ko[o];c.instanceId=r,c.object=this,t.push(c)}ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(s*this.count),s,this.count,uu,ei));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const wc=new I,nm=new I,im=new tt;class Pi{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=wc.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||im.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fs=new xi,Go=new I;class Mu{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],M=s[10],m=s[11],p=s[12],x=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-d,v-p).normalize(),n[1].setComponents(c+r,f+l,m+d,v+p).normalize(),n[2].setComponents(c+o,f+u,m+g,v+x).normalize(),n[3].setComponents(c-o,f-u,m-g,v-x).normalize(),n[4].setComponents(c-a,f-h,m-M,v-_).normalize(),t===Di)n[5].setComponents(c+a,f+h,m+M,v+_).normalize();else if(t===Ea)n[5].setComponents(a,h,M,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class za extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wa=new I,Ta=new I,Gh=new Oe,Fr=new yr,Ho=new xi,Tc=new I,Hh=new I;class ka extends Pt{constructor(e=new xt,t=new za){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wa.fromBufferAttribute(t,s-1),Ta.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ta);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;Gh.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(Gh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let M=d,m=g-1;M<m;M+=l){const p=u.getX(M),x=u.getX(M+1),_=Vo(this,e,Fr,c,p,x);_&&t.push(_)}if(this.isLineLoop){const M=u.getX(g-1),m=u.getX(d),p=Vo(this,e,Fr,c,M,m);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let M=d,m=g-1;M<m;M+=l){const p=Vo(this,e,Fr,c,M,M+1);p&&t.push(p)}if(this.isLineLoop){const M=Vo(this,e,Fr,c,g-1,d);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vo(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(wa.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),t.distanceSqToSegment(wa,Ta,Tc,Hh)>n)return;Tc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Tc);if(!(c<e.near||c>e.far))return{distance:c,point:Hh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Vh=new I,Wh=new I;class Ad extends ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vh.fromBufferAttribute(t,s),Wh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vh.distanceTo(Wh);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sm extends ka{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class po extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xh=new Oe,Vl=new yr,Wo=new xi,Xo=new I;class Ga extends Pt{constructor(e=new xt,t=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Xh.copy(s).invert(),Vl.copy(e.ray).applyMatrix4(Xh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,M=d;g<M;g++){const m=l.getX(g);Xo.fromBufferAttribute(h,m),qh(Xo,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,M=d;g<M;g++)Xo.fromBufferAttribute(h,g),qh(Xo,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qh(i,e,t,n,s,r,o){const a=Vl.distanceSqToPoint(i);if(a<t){const c=new I;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $e extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ha extends Ht{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rd extends Ht{constructor(e,t,n,s,r,o,a,c,l,u=sr){if(u!==sr&&u!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===sr&&(n=bs),n===void 0&&u===fr&&(n=hr),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:_n,this.minFilter=c!==void 0?c:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,s=[],r=[],o=[],a=new I,c=new Oe;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Su extends _i{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rm extends Su{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const qo=new I,Ac=new bu,Rc=new bu,Cc=new bu;class Cd extends _i{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),l=qo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),Ac.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,M,m),Rc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,M,m),Cc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,M,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Rc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Cc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ac.calc(c),Rc.calc(c),Cc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function om(i,e){const t=1-i;return t*t*e}function am(i,e){return 2*(1-i)*i*e}function cm(i,e){return i*i*e}function qr(i,e,t,n){return om(i,e)+am(i,t)+cm(i,n)}function lm(i,e){const t=1-i;return t*t*t*e}function um(i,e){const t=1-i;return 3*t*t*i*e}function hm(i,e){return 3*(1-i)*i*i*e}function fm(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return lm(i,e)+um(i,t)+hm(i,n)+fm(i,s)}class Pd extends _i{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dm extends _i{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y),Yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ld extends _i{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pm extends _i{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends _i{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends _i{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y),qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nd extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Yh(a,c.x,l.x,u.x,h.x),Yh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var Aa=Object.freeze({__proto__:null,ArcCurve:rm,CatmullRomCurve3:Cd,CubicBezierCurve:Pd,CubicBezierCurve3:dm,EllipseCurve:Su,LineCurve:Ld,LineCurve3:pm,QuadraticBezierCurve:Id,QuadraticBezierCurve3:Dd,SplineCurve:Nd});class mm extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Aa[s.type]().fromJSON(s))}return this}}class Wl extends mm{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ld(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Id(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Pd(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Nd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Su(e,t,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Eu extends xt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new I,f=new he,d=new I,g=new I,M=new I;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(M.x,M.y,M.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(g)}for(let x=0;x<=t;x++){const _=n+x*u*s,v=Math.sin(_),R=Math.cos(_);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*v,h.y=e[T].y,h.z=e[T].x*R,o.push(h.x,h.y,h.z),f.x=x/t,f.y=T/(e.length-1),a.push(f.x,f.y);const A=c[3*T+0]*v,w=c[3*T+1],b=c[3*T+0]*R;l.push(A,w,b)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){const v=_+x*e.length,R=v,T=v+e.length,A=v+e.length+1,w=v+1;r.push(R,T,w),r.push(A,w,T)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.points,e.segments,e.phiStart,e.phiLength)}}class wu extends Eu{constructor(e=1,t=1,n=4,s=8){const r=new Wl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new wu(e.radius,e.length,e.capSegments,e.radialSegments)}}class Mr extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new I,u=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jt extends xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const M=[],m=n/2;let p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){const v=new I,R=new I;let T=0;const A=(t-e)/n;for(let w=0;w<=r;w++){const b=[],y=w/r,E=y*(t-e)+e;for(let L=0;L<=s;L++){const C=L/s,N=C*c+a,z=Math.sin(N),B=Math.cos(N);R.x=E*z,R.y=-y*n+m,R.z=E*B,h.push(R.x,R.y,R.z),v.set(z,A,B).normalize(),f.push(v.x,v.y,v.z),d.push(C,1-y),b.push(g++)}M.push(b)}for(let w=0;w<s;w++)for(let b=0;b<r;b++){const y=M[b][w],E=M[b+1][w],L=M[b+1][w+1],C=M[b][w+1];(e>0||b!==0)&&(u.push(y,E,C),T+=3),(t>0||b!==r-1)&&(u.push(E,L,C),T+=3)}l.addGroup(p,T,0),p+=T}function _(v){const R=g,T=new he,A=new I;let w=0;const b=v===!0?e:t,y=v===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const E=g;for(let L=0;L<=s;L++){const N=L/s*c+a,z=Math.cos(N),B=Math.sin(N);A.x=b*B,A.y=m*y,A.z=b*z,h.push(A.x,A.y,A.z),f.push(0,y,0),T.x=z*.5+.5,T.y=B*.5*y+.5,d.push(T.x,T.y),g++}for(let L=0;L<s;L++){const C=R+L,N=E+L;v===!0?u.push(N,N+1,C):u.push(N+1,N,C),w+=3}l.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new io(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tu extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new I,v=new I,R=new I;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],v),d(t[T+2],R),c(_,v,R,x)}function c(x,_,v,R){const T=R+1,A=[];for(let w=0;w<=T;w++){A[w]=[];const b=x.clone().lerp(v,w/T),y=_.clone().lerp(v,w/T),E=T-w;for(let L=0;L<=E;L++)L===0&&w===T?A[w][L]=b:A[w][L]=b.clone().lerp(y,L/E)}for(let w=0;w<T;w++)for(let b=0;b<2*(T-w)-1;b++){const y=Math.floor(b/2);b%2===0?(f(A[w][y+1]),f(A[w+1][y]),f(A[w][y])):(f(A[w][y+1]),f(A[w+1][y+1]),f(A[w+1][y]))}}function l(x){const _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){const x=new I;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const v=m(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;o.push(v,1-R)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){const _=o[x+0],v=o[x+2],R=o[x+4],T=Math.max(_,v,R),A=Math.min(_,v,R);T>.9&&A<.1&&(_<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){const v=x*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){const x=new I,_=new I,v=new I,R=new I,T=new he,A=new he,w=new he;for(let b=0,y=0;b<r.length;b+=9,y+=6){x.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),w.set(o[y+4],o[y+5]),R.copy(x).add(_).add(v).divideScalar(3);const E=m(R);M(T,y+0,x,E),M(A,y+2,_,E),M(w,y+4,v,E)}}function M(x,_,v,R){R<0&&x.x===1&&(o[_]=x.x-1),v.x===0&&v.z===0&&(o[_]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.vertices,e.indices,e.radius,e.details)}}class Ud extends Wl{constructor(e){super(e),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Wl().fromJSON(s))}return this}}const gm={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Fd(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,f,d;if(n&&(r=Mm(i,e,r,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let g=t;g<s;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return so(r,o,t,a,c,d,0),o}};function Fd(i,e,t,n,s){let r,o;if(s===Im(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Kh(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Kh(r,i[r],i[r+1],o);return o&&Va(o,o.next)&&(oo(o),o=o.next),o}function Es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Va(t,t.next)||It(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function so(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Tm(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?_m(i,n,s,r):xm(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),oo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=vm(Es(i),e,t),so(i,e,t,n,s,r,2)):o===2&&ym(i,e,t,n,s,r):so(Es(i),e,t,n,s,r,1);break}}}function xm(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Js(s,a,r,c,o,l,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _m(i,e,t,n){const s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,M=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=Xl(d,g,e,t,n),x=Xl(M,m,e,t,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=x;){if(_.x>=d&&_.x<=M&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Js(a,u,c,h,l,f,_.x,_.y)&&It(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Js(a,u,c,h,l,f,v.x,v.y)&&It(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=M&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Js(a,u,c,h,l,f,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Js(a,u,c,h,l,f,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function vm(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Va(s,r)&&Od(s,n,n.next,r)&&ro(s,r)&&ro(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),oo(n),oo(n.next),n=i=r),n=n.next}while(n!==i);return Es(n)}function ym(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cm(o,a)){let c=Bd(o,a);o=Es(o,o.next),c=Es(c,c.next),so(o,e,t,n,s,r,0),so(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Mm(i,e,t,n){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Fd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Rm(l));for(s.sort(Sm),r=0;r<s.length;r++)t=bm(s[r],t);return t}function Sm(i,e){return i.x-e.x}function bm(i,e){const t=Em(i,e);if(!t)return e;const n=Bd(t,i);return Es(n,n.next),Es(t,t.next)}function Em(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Js(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),ro(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&wm(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function wm(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Tm(i,e,t,n){let s=i;do s.z===0&&(s.z=Xl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Am(s)}function Am(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Xl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Js(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Cm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Pm(i,e)&&(ro(i,e)&&ro(e,i)&&Lm(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Va(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Va(i,e){return i.x===e.x&&i.y===e.y}function Od(i,e,t,n){const s=Ko(It(i,e,t)),r=Ko(It(i,e,n)),o=Ko(It(t,n,i)),a=Ko(It(t,n,e));return!!(s!==r&&o!==a||s===0&&Yo(i,t,e)||r===0&&Yo(i,n,e)||o===0&&Yo(t,i,n)||a===0&&Yo(t,e,n))}function Yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ko(i){return i>0?1:i<0?-1:0}function Pm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Od(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ro(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Lm(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bd(i,e){const t=new ql(i.i,i.x,i.y),n=new ql(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(i,e,t,n){const s=new ql(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Im(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Kr{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Kr.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];jh(e),Zh(n,e);let o=e.length;t.forEach(jh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Zh(n,t[c]);const a=gm.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function jh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Au extends xt{constructor(e=new Ud([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Dm;let _,v=!1,R,T,A,w;p&&(_=p.getSpacedPoints(u),v=!0,f=!1,R=p.computeFrenetFrames(u,!1),T=new I,A=new I,w=new I),f||(m=0,d=0,g=0,M=0);const b=a.extractPoints(l);let y=b.shape;const E=b.holes;if(!Kr.isClockWise(y)){y=y.reverse();for(let J=0,ae=E.length;J<ae;J++){const O=E[J];Kr.isClockWise(O)&&(E[J]=O.reverse())}}const C=Kr.triangulateShape(y,E),N=y;for(let J=0,ae=E.length;J<ae;J++){const O=E[J];y=y.concat(O)}function z(J,ae,O){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ae,O)}const B=y.length,V=C.length;function U(J,ae,O){let ve,ue,Ce;const me=J.x-ae.x,Ye=J.y-ae.y,Te=O.x-J.x,F=O.y-J.y,P=me*me+Ye*Ye,K=me*F-Ye*Te;if(Math.abs(K)>Number.EPSILON){const ne=Math.sqrt(P),ce=Math.sqrt(Te*Te+F*F),ie=ae.x-Ye/ne,Be=ae.y+me/ne,ye=O.x-F/ce,Le=O.y+Te/ce,at=((ye-ie)*F-(Le-Be)*Te)/(me*F-Ye*Te);ve=ie+me*at-J.x,ue=Be+Ye*at-J.y;const de=ve*ve+ue*ue;if(de<=2)return new he(ve,ue);Ce=Math.sqrt(de/2)}else{let ne=!1;me>Number.EPSILON?Te>Number.EPSILON&&(ne=!0):me<-Number.EPSILON?Te<-Number.EPSILON&&(ne=!0):Math.sign(Ye)===Math.sign(F)&&(ne=!0),ne?(ve=-Ye,ue=me,Ce=Math.sqrt(P)):(ve=me,ue=Ye,Ce=Math.sqrt(P/2))}return new he(ve/Ce,ue/Ce)}const k=[];for(let J=0,ae=N.length,O=ae-1,ve=J+1;J<ae;J++,O++,ve++)O===ae&&(O=0),ve===ae&&(ve=0),k[J]=U(N[J],N[O],N[ve]);const G=[];let j,se=k.concat();for(let J=0,ae=E.length;J<ae;J++){const O=E[J];j=[];for(let ve=0,ue=O.length,Ce=ue-1,me=ve+1;ve<ue;ve++,Ce++,me++)Ce===ue&&(Ce=0),me===ue&&(me=0),j[ve]=U(O[ve],O[Ce],O[me]);G.push(j),se=se.concat(j)}for(let J=0;J<m;J++){const ae=J/m,O=d*Math.cos(ae*Math.PI/2),ve=g*Math.sin(ae*Math.PI/2)+M;for(let ue=0,Ce=N.length;ue<Ce;ue++){const me=z(N[ue],k[ue],ve);Q(me.x,me.y,-O)}for(let ue=0,Ce=E.length;ue<Ce;ue++){const me=E[ue];j=G[ue];for(let Ye=0,Te=me.length;Ye<Te;Ye++){const F=z(me[Ye],j[Ye],ve);Q(F.x,F.y,-O)}}}const le=g+M;for(let J=0;J<B;J++){const ae=f?z(y[J],se[J],le):y[J];v?(A.copy(R.normals[0]).multiplyScalar(ae.x),T.copy(R.binormals[0]).multiplyScalar(ae.y),w.copy(_[0]).add(A).add(T),Q(w.x,w.y,w.z)):Q(ae.x,ae.y,0)}for(let J=1;J<=u;J++)for(let ae=0;ae<B;ae++){const O=f?z(y[ae],se[ae],le):y[ae];v?(A.copy(R.normals[J]).multiplyScalar(O.x),T.copy(R.binormals[J]).multiplyScalar(O.y),w.copy(_[J]).add(A).add(T),Q(w.x,w.y,w.z)):Q(O.x,O.y,h/u*J)}for(let J=m-1;J>=0;J--){const ae=J/m,O=d*Math.cos(ae*Math.PI/2),ve=g*Math.sin(ae*Math.PI/2)+M;for(let ue=0,Ce=N.length;ue<Ce;ue++){const me=z(N[ue],k[ue],ve);Q(me.x,me.y,h+O)}for(let ue=0,Ce=E.length;ue<Ce;ue++){const me=E[ue];j=G[ue];for(let Ye=0,Te=me.length;Ye<Te;Ye++){const F=z(me[Ye],j[Ye],ve);v?Q(F.x,F.y+_[u-1].y,_[u-1].x+O):Q(F.x,F.y,h+O)}}}H(),ee();function H(){const J=s.length/3;if(f){let ae=0,O=B*ae;for(let ve=0;ve<V;ve++){const ue=C[ve];ge(ue[2]+O,ue[1]+O,ue[0]+O)}ae=u+m*2,O=B*ae;for(let ve=0;ve<V;ve++){const ue=C[ve];ge(ue[0]+O,ue[1]+O,ue[2]+O)}}else{for(let ae=0;ae<V;ae++){const O=C[ae];ge(O[2],O[1],O[0])}for(let ae=0;ae<V;ae++){const O=C[ae];ge(O[0]+B*u,O[1]+B*u,O[2]+B*u)}}n.addGroup(J,s.length/3-J,0)}function ee(){const J=s.length/3;let ae=0;oe(N,ae),ae+=N.length;for(let O=0,ve=E.length;O<ve;O++){const ue=E[O];oe(ue,ae),ae+=ue.length}n.addGroup(J,s.length/3-J,1)}function oe(J,ae){let O=J.length;for(;--O>=0;){const ve=O;let ue=O-1;ue<0&&(ue=J.length-1);for(let Ce=0,me=u+m*2;Ce<me;Ce++){const Ye=B*Ce,Te=B*(Ce+1),F=ae+ve+Ye,P=ae+ue+Ye,K=ae+ue+Te,ne=ae+ve+Te;_e(F,P,K,ne)}}}function Q(J,ae,O){c.push(J),c.push(ae),c.push(O)}function ge(J,ae,O){we(J),we(ae),we(O);const ve=s.length/3,ue=x.generateTopUV(n,s,ve-3,ve-2,ve-1);We(ue[0]),We(ue[1]),We(ue[2])}function _e(J,ae,O,ve){we(J),we(ae),we(ve),we(ae),we(O),we(ve);const ue=s.length/3,Ce=x.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);We(Ce[0]),We(Ce[1]),We(Ce[3]),We(Ce[1]),We(Ce[2]),We(Ce[3])}function we(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function We(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Nm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Aa[s.type]().fromJSON(s)),new Au(n,e.options)}}const Dm={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],M=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-h),new he(f,1-g),new he(M,1-p)]:[new he(a,1-c),new he(u,1-h),new he(d,1-g),new he(m,1-p)]}};function Nm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Wa extends Tu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wa(e.radius,e.detail)}}class ht extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],M=[],m=[];for(let p=0;p<u;p++){const x=p*f-o;for(let _=0;_<l;_++){const v=_*h-r;g.push(v,-x,0),M.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const _=x+l*p,v=x+l*(p+1),R=x+1+l*(p+1),T=x+1+l*p;d.push(_,v,T),d.push(v,R,T)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ru extends xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=e;const f=(t-e)/s,d=new I,g=new he;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let M=0;M<s;M++){const m=M*(n+1);for(let p=0;p<n;p++){const x=p+m,_=x,v=x+n+1,R=x+n+2,T=x+1;a.push(_,v,T),a.push(v,R,T)}}this.setIndex(a),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ru(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ki extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new I,f=new I,d=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){const x=[],_=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const T=R/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),m.push(T+v,1-_),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const _=u[p][x+1],v=u[p][x],R=u[p+1][x],T=u[p+1][x+1];(p!==0||o>0)&&d.push(_,v,T),(p!==n-1||c<Math.PI)&&d.push(v,R,T)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(M,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cu extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new I,h=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const M=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(M),h.y=(e+t*Math.cos(m))*Math.sin(M),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const M=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(M,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pu extends xt{constructor(e=new Dd(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new he;let u=new I;const h=[],f=[],d=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function M(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),x(),p()}function m(_){u=e.getPointAt(_/t,u);const v=o.normals[_],R=o.binormals[_];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,w=Math.sin(A),b=-Math.cos(A);c.x=b*v.x+w*R.x,c.y=b*v.y+w*R.y,c.z=b*v.z+w*R.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){const R=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),A=(s+1)*_+v,w=(s+1)*(_-1)+v;g.push(R,T,w),g.push(T,A,w)}}function x(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Pu(new Aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Um extends Pn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ee(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class st extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sn extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class di extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lu extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fm extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function jo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $h(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function zd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class mo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class zm extends mo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-n;break;case uh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,c=2*n-t;break;case uh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),M=g*g,m=M*g,p=-f*m+2*f*M-f*g,x=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*M+.5*g,v=d*m-d*M;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+x*o[l+R]+_*o[c+R]+v*o[h+R];return r}}class km extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class Gm extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class vi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new km(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Om(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){const M=t[h+g];if(M!==t[f+g]||M!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=eo;class Sr extends vi{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Qr;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class kd extends vi{}kd.prototype.ValueTypeName="color";class mr extends vi{}mr.prototype.ValueTypeName="number";class Hm extends mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)oi.slerpFlat(r,0,o,l-a,o,l,c);return r}}class gr extends vi{InterpolantFactoryMethodLinear(e){return new Hm(this.times,this.values,this.getValueSize(),e)}}gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;class br extends vi{constructor(e,t,n){super(e,t,n)}}br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=Qr;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class xr extends vi{}xr.prototype.ValueTypeName="vector";class Vm{constructor(e="",t=-1,n=[],s=Jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xm(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(vi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Bm(c);c=$h(c,1,u),l=$h(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new mr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,g,M){if(d.length!==0){const m=[],p=[];zd(d,m,p,g),m.length!==0&&M.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let M=0;M<f[g].morphTargets.length;M++)d[f[g].morphTargets[M]]=-1;for(const M in d){const m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){const _=f[g];m.push(_.time),p.push(_.morphTarget===M?1:0)}s.push(new mr(".morphTargetInfluence["+M+"]",m,p))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(xr,d+".position",f,"pos",s),n(gr,d+".quaternion",f,"rot",s),n(xr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Wm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mr;case"vector":case"vector2":case"vector3":case"vector4":return xr;case"color":return kd;case"quaternion":return gr;case"bool":case"boolean":return Sr;case"string":return br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Xm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Wm(i.type);if(i.times===void 0){const t=[],n=[];zd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class qm{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}}const Ym=new qm;class Er{constructor(e){this.manager=e!==void 0?e:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Er.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti={};class Km extends Error{constructor(e,t){super(e),this.response=t}}class Gd extends Er{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=es.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ti[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let M=0;const m=new ReadableStream({start(p){x();function x(){h.read().then(({done:_,value:v})=>{if(_)p.close();else{M+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:d});for(let T=0,A=u.length;T<A;T++){const w=u[T];w.onProgress&&w.onProgress(R)}p.enqueue(v),x()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Km(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{es.add(e,l);const u=Ti[e];delete Ti[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Ti[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class jm extends Er{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=es.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=to("img");function c(){u(),es.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Zm extends Er{constructor(e){super(e)}load(e,t,n,s){const r=new Ht,o=new jm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Xa extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qa extends Xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pc=new Oe,Jh=new I,Qh=new I;class Iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mu,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $m extends Iu{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Du extends Xa{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $m}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ef=new Oe,Or=new I,Lc=new I;class Jm extends Iu{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(e.matrixWorld),n.position.copy(Or),Lc.copy(n.position),Lc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lc),n.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef)}}class Ya extends Xa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class go extends Md{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qm extends Iu{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rs extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class jr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class eg extends Er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=es.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return es.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),es.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(e,c),r.manager.itemStart(e)}}class tg extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Nu="\\[\\]\\.:\\/",ng=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",ig="[^"+Nu.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),cg=new RegExp("^"+sg+rg+og+ag+"$"),lg=["material","materials","bones","map"];class ug{constructor(e,t,n){const s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(e){const t=cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=ug;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const tf=new Oe;class hg{constructor(e,t,n=0,s=1/0){this.ray=new yr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(e,t=!0,n=[]){return Yl(e,this,n,t),n.sort(nf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yl(e[s],this,n,t);return n.sort(nf),n}}function nf(i,e){return i.distance-e.distance}function Yl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Yl(r[o],e,t,!0)}}class fg{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}function sf(i,e,t,n){const s=dg(n);switch(t){case od:return i*e;case cd:return i*e;case ld:return i*e*2;case uu:return i*e/s.components*s.byteLength;case hu:return i*e/s.components*s.byteLength;case ud:return i*e*2/s.components*s.byteLength;case fu:return i*e*2/s.components*s.byteLength;case ad:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case du:return i*e*4/s.components*s.byteLength;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ma:case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hd:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dg(i){switch(i){case Bi:case id:return{byteLength:1,components:1};case Jr:case sd:case As:return{byteLength:2,components:1};case cu:case lu:return{byteLength:2,components:4};case bs:case au:case ei:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ru}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ru);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pg(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],M=h[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const M=h[d];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,zg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ax=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,px=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ex=`#if defined( USE_POINTS_UV )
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
#endif`,wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Qx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,e_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m_=`uniform sampler2D t2D;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,M_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,S_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`uniform float scale;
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#define LAMBERT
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
}`,L_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,I_=`#define MATCAP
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
}`,D_=`#define MATCAP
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
}`,N_=`#define NORMAL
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
}`,U_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,F_=`#define PHONG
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
}`,O_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,B_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,k_=`#define TOON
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
}`,G_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,H_=`uniform float size;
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,q_=`uniform float rotation;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:xg,alphamap_pars_fragment:_g,alphatest_fragment:vg,alphatest_pars_fragment:yg,aomap_fragment:Mg,aomap_pars_fragment:Sg,batching_pars_vertex:bg,batching_vertex:Eg,begin_vertex:wg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Dg,color_fragment:Ng,color_pars_fragment:Ug,color_pars_vertex:Fg,color_vertex:Og,common:Bg,cube_uv_reflection_fragment:zg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Hg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:Yg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:jg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:ax,envmap_vertex:$g,fog_vertex:Jg,fog_pars_vertex:Qg,fog_fragment:ex,fog_pars_fragment:tx,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:lx,lights_phong_fragment:ux,lights_phong_pars_fragment:hx,lights_physical_fragment:fx,lights_physical_pars_fragment:dx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:yx,map_fragment:Mx,map_pars_fragment:Sx,map_particle_fragment:bx,map_particle_pars_fragment:Ex,metalnessmap_fragment:wx,metalnessmap_pars_fragment:Tx,morphinstance_vertex:Ax,morphcolor_vertex:Rx,morphnormal_vertex:Cx,morphtarget_pars_vertex:Px,morphtarget_vertex:Lx,normal_fragment_begin:Ix,normal_fragment_maps:Dx,normal_pars_fragment:Nx,normal_pars_vertex:Ux,normal_vertex:Fx,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Gx,opaque_fragment:Hx,packing:Vx,premultiplied_alpha_fragment:Wx,project_vertex:Xx,dithering_fragment:qx,dithering_pars_fragment:Yx,roughnessmap_fragment:Kx,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:Zx,shadowmap_pars_vertex:$x,shadowmap_vertex:Jx,shadowmask_pars_fragment:Qx,skinbase_vertex:e_,skinning_pars_vertex:t_,skinning_vertex:n_,skinnormal_vertex:i_,specularmap_fragment:s_,specularmap_pars_fragment:r_,tonemapping_fragment:o_,tonemapping_pars_fragment:a_,transmission_fragment:c_,transmission_pars_fragment:l_,uv_pars_fragment:u_,uv_pars_vertex:h_,uv_vertex:f_,worldpos_vertex:d_,background_vert:p_,background_frag:m_,backgroundCube_vert:g_,backgroundCube_frag:x_,cube_vert:__,cube_frag:v_,depth_vert:y_,depth_frag:M_,distanceRGBA_vert:S_,distanceRGBA_frag:b_,equirect_vert:E_,equirect_frag:w_,linedashed_vert:T_,linedashed_frag:A_,meshbasic_vert:R_,meshbasic_frag:C_,meshlambert_vert:P_,meshlambert_frag:L_,meshmatcap_vert:I_,meshmatcap_frag:D_,meshnormal_vert:N_,meshnormal_frag:U_,meshphong_vert:F_,meshphong_frag:O_,meshphysical_vert:B_,meshphysical_frag:z_,meshtoon_vert:k_,meshtoon_frag:G_,points_vert:H_,points_frag:V_,shadow_vert:W_,shadow_frag:X_,sprite_vert:q_,sprite_frag:Y_},xe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},fi={basic:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:hn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:hn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:hn([xe.points,xe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:hn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:hn([xe.common,xe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:hn([xe.sprite,xe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:hn([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:hn([xe.lights,xe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};fi.physical={uniforms:hn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Zo={r:0,b:0,g:0},ds=new si,K_=new Oe;function j_(i,e,t,n,s,r,o){const a=new Ee(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function M(_){let v=!1;const R=g(_);R===null?p(a,c):R&&R.isColor&&(p(R,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===Oa)?(u===void 0&&(u=new Pe(new $t(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:pr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ds.copy(v.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(ds)),u.material.toneMapped=lt.getTransfer(R.colorSpace)!==St,(h!==R||f!==R.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Pe(new ht(2,2),new ri({name:"BackgroundMaterial",uniforms:pr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=lt.getTransfer(R.colorSpace)!==St,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Zo,yd(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:M,addToRenderList:m,dispose:x}}function Z_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,E,L,C,N){let z=!1;const B=h(C,L,E);r!==B&&(r=B,l(r.object)),z=d(y,C,L,N),z&&g(y,C,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(y,E,L,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,E,L){const C=L.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let z=N[E.id];z===void 0&&(z={},N[E.id]=z);let B=z[C];return B===void 0&&(B=f(c()),z[C]=B),B}function f(y){const E=[],L=[],C=[];for(let N=0;N<t;N++)E[N]=0,L[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:C,object:y,attributes:{},index:null}}function d(y,E,L,C){const N=r.attributes,z=E.attributes;let B=0;const V=L.getAttributes();for(const U in V)if(V[U].location>=0){const G=N[U];let j=z[U];if(j===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),G===void 0||G.attribute!==j||j&&G.data!==j.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function g(y,E,L,C){const N={},z=E.attributes;let B=0;const V=L.getAttributes();for(const U in V)if(V[U].location>=0){let G=z[U];G===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));const j={};j.attribute=G,G&&G.data&&(j.data=G.data),N[U]=j,B++}r.attributes=N,r.attributesNum=B,r.index=C}function M(){const y=r.newAttributes;for(let E=0,L=y.length;E<L;E++)y[E]=0}function m(y){p(y,0)}function p(y,E){const L=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;L[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),N[y]!==E&&(i.vertexAttribDivisor(y,E),N[y]=E)}function x(){const y=r.newAttributes,E=r.enabledAttributes;for(let L=0,C=E.length;L<C;L++)E[L]!==y[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function _(y,E,L,C,N,z,B){B===!0?i.vertexAttribIPointer(y,E,L,N,z):i.vertexAttribPointer(y,E,L,C,N,z)}function v(y,E,L,C){M();const N=C.attributes,z=L.getAttributes(),B=E.defaultAttributeValues;for(const V in z){const U=z[V];if(U.location>=0){let k=N[V];if(k===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){const G=k.normalized,j=k.itemSize,se=e.get(k);if(se===void 0)continue;const le=se.buffer,H=se.type,ee=se.bytesPerElement,oe=H===i.INT||H===i.UNSIGNED_INT||k.gpuType===au;if(k.isInterleavedBufferAttribute){const Q=k.data,ge=Q.stride,_e=k.offset;if(Q.isInstancedInterleavedBuffer){for(let we=0;we<U.locationSize;we++)p(U.location+we,Q.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let we=0;we<U.locationSize;we++)m(U.location+we);i.bindBuffer(i.ARRAY_BUFFER,le);for(let we=0;we<U.locationSize;we++)_(U.location+we,j/U.locationSize,H,G,ge*ee,(_e+j/U.locationSize*we)*ee,oe)}else{if(k.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)p(U.location+Q,k.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Q=0;Q<U.locationSize;Q++)_(U.location+Q,j/U.locationSize,H,G,j*ee,j/U.locationSize*Q*ee,oe)}}else if(B!==void 0){const G=B[V];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(U.location,G);break;case 3:i.vertexAttrib3fv(U.location,G);break;case 4:i.vertexAttrib4fv(U.location,G);break;default:i.vertexAttrib1fv(U.location,G)}}}}x()}function R(){w();for(const y in n){const E=n[y];for(const L in E){const C=E[L];for(const N in C)u(C[N].object),delete C[N];delete E[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const E=n[y.id];for(const L in E){const C=E[L];for(const N in C)u(C[N].object),delete C[N];delete E[L]}delete n[y.id]}function A(y){for(const E in n){const L=n[E];if(L[y.id]===void 0)continue;const C=L[y.id];for(const N in C)u(C[N].object),delete C[N];delete L[y.id]}}function w(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function $_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let M=0;M<h;M++)g+=u[M]*f[M];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function J_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Bi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ei&&!w)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function Q_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Pi,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const x=r?0:n,_=x*4;let v=p.clippingState||null;c.value=v,v=u(g,f,_,d);for(let R=0;R!==_;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){const M=h!==null?h.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const p=d+M*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==M;++_,v+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function ev(i){let e=new WeakMap;function t(o,a){return a===Ma?o.mapping=lr:a===dl&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ma||a===dl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new $0(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Qs=4,rf=[.125,.215,.35,.446,.526,.582],ys=20,Ic=new go,of=new Ee;let Dc=null,Nc=0,Uc=0,Fc=!1;const _s=(1+Math.sqrt(5))/2,Ys=1/_s,af=[new I(-_s,Ys,0),new I(_s,Ys,0),new I(-Ys,0,_s),new I(Ys,0,_s),new I(0,_s,-Ys),new I(0,_s,Ys),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class _r{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Dc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Nc,Uc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:As,format:kn,colorSpace:vn,depthBuffer:!1},s=cf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(r)),this._blurMaterial=nv(r,e,t)}return s}_compileMaterial(e){const t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,n,s){const a=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(of),u.toneMapping=Ni,u.autoClear=!1;const d=new Ot({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Pe(new $t,d);let M=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,M=!0):(d.color.copy(of),M=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const _=this._cubeSize;$o(s,x*_,p>2?_:0,_,_),u.setRenderTarget(s),M&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===lr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;$o(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ic)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=af[(s-r-1)%af.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Pe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),M=r/g,m=isFinite(r)?1+Math.floor(u*M):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);const p=[];let x=0;for(let A=0;A<ys;++A){const w=A/M,b=Math.exp(-w*w/2);p.push(b),A===0?x+=b:A<m&&(x+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const v=this._sizeLods[s],R=3*v*(s>_-Qs?s-_+Qs:0),T=4*(this._cubeSize-v);$o(t,R,T,3*v,2*v),c.setRenderTarget(t),c.render(h,Ic)}}function tv(i){const e=[],t=[],n=[];let s=i;const r=i-Qs+1+rf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Qs?c=rf[o-i+Qs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,M=3,m=2,p=1,x=new Float32Array(M*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,w=T>2?0:-1,b=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];x.set(b,M*g*T),_.set(f,m*g*T);const y=[T,T,T,T,T,T];v.set(y,p*g*T)}const R=new xt;R.setAttribute("position",new Zt(x,M)),R.setAttribute("uv",new Zt(_,m)),R.setAttribute("faceIndex",new Zt(v,p)),e.push(R),s>Qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cf(i,e,t){const n=new zi(i,e,t);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function nv(i,e,t){const n=new Float32Array(ys),s=new I(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function lf(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function uf(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Fu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function iv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ma||c===dl,u=c===lr||c===ur;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _r(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new _r(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function sv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rv(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let M=0;if(d!==null){const x=d.array;M=d.version;for(let _=0,v=x.length;_<v;_+=3){const R=x[_+0],T=x[_+1],A=x[_+2];f.push(R,T,T,A,A,R)}}else if(g!==void 0){const x=g.array;M=g.version;for(let _=0,v=x.length/3-1;_<v;_+=3){const R=_+0,T=_+1,A=_+2;f.push(R,T,T,A,A,R)}}else return;const m=new(pd(f)?vd:_d)(f,1);m.version=M;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ov(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,M){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,M,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*M[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function av(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,e,t){const n=new WeakMap,s=new dt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),M===!0&&(v=2),m===!0&&(v=3);let R=a.attributes.position.count*v,T=1;R>e.maxTextureSize&&(T=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const A=new Float32Array(R*T*4*h),w=new gd(A,R,T,h);w.type=ei,w.needsUpdate=!0;const b=v*4;for(let E=0;E<h;E++){const L=p[E],C=x[E],N=_[E],z=R*T*4*E;for(let B=0;B<L.count;B++){const V=B*b;g===!0&&(s.fromBufferAttribute(L,B),A[z+V+0]=s.x,A[z+V+1]=s.y,A[z+V+2]=s.z,A[z+V+3]=0),M===!0&&(s.fromBufferAttribute(C,B),A[z+V+4]=s.x,A[z+V+5]=s.y,A[z+V+6]=s.z,A[z+V+7]=0),m===!0&&(s.fromBufferAttribute(N,B),A[z+V+8]=s.x,A[z+V+9]=s.y,A[z+V+10]=s.z,A[z+V+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new he(R,T)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const M=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lv(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Vd=new Ht,hf=new Rd(1,1),Wd=new gd,Xd=new U0,qd=new Sd,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function wr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),Wt(t,n)}}function mv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),Wt(t,n)}}function gv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),Wt(t,n)}}function xv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Mv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function wv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hf.compareFunction=dd,r=hf):r=Vd,t.setTexture2D(e||r,s)}function Tv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xd,s)}function Av(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qd,s)}function Rv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wd,s)}function Cv(i){switch(i){case 5126:return uv;case 35664:return hv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){const t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){const t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dv(i,e){const t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Nv(i,e){const t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Uv(i,e){const t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){const t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ov(i,e){i.uniform1iv(this.addr,e)}function Bv(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function kv(i,e){i.uniform4iv(this.addr,e)}function Gv(i,e){i.uniform1uiv(this.addr,e)}function Hv(i,e){i.uniform2uiv(this.addr,e)}function Vv(i,e){i.uniform3uiv(this.addr,e)}function Wv(i,e){i.uniform4uiv(this.addr,e)}function Xv(i,e,t){const n=this.cache,s=e.length,r=Ka(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vd,r[o])}function qv(i,e,t){const n=this.cache,s=e.length,r=Ka(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xd,r[o])}function Yv(i,e,t){const n=this.cache,s=e.length,r=Ka(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qd,r[o])}function Kv(i,e,t){const n=this.cache,s=e.length,r=Ka(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function jv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Iv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return Gv;case 36294:return Hv;case 36295:return Vv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Kv}}class Zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}}class $v{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}}class Jv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Oc=/(\w+)(\])?(\[|\.)?/g;function xf(i,e){i.seq.push(e),i.map[e.id]=e}function Qv(i,e,t){const n=i.name,s=n.length;for(Oc.lastIndex=0;;){const r=Oc.exec(n),o=Oc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xf(t,l===void 0?new Zv(a,i,e):new $v(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Jv(a),xf(t,h)),t=h}}}class ga{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qv(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function _f(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ey=37297;let ty=0;function ny(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const vf=new tt;function iy(i){lt._getMatrix(vf,lt.workingColorSpace,i);const e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ny(i.getShaderSource(e),o)}else return s}function sy(i,e){const t=iy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ry(i,e){let t;switch(e){case Xp:t="Linear";break;case qp:t="Reinhard";break;case Yp:t="Cineon";break;case Kp:t="ACESFilmic";break;case Zp:t="AgX";break;case Fa:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jo=new I;function oy(){lt.getLuminanceCoefficients(Jo);const i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function cy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ly(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Gr(i){return i!==""}function Mf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(uy,fy)}const hy=new Map;function fy(i,e){let t=it[e];if(t===void 0){const n=hy.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}const dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(dy,py)}function py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function my(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ua?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case ur:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function _y(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:e="ENVMAP_BLENDING_MULTIPLY";break;case Vp:e="ENVMAP_BLENDING_MIX";break;case Wp:e="ENVMAP_BLENDING_ADD";break}return e}function vy(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function yy(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=my(t),l=gy(t),u=xy(t),h=_y(t),f=vy(t),d=ay(t),g=cy(r),M=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?it.tonemapping_pars_fragment:"",t.toneMapping!==Ni?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),o=Kl(o),o=Mf(o,t),o=Sf(o,t),a=Kl(a),a=Mf(a,t),a=Sf(a,t),o=bf(o),a=bf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=x+m+o,v=x+p+a,R=_f(s,s.VERTEX_SHADER,_),T=_f(s,s.FRAGMENT_SHADER,v);s.attachShader(M,R),s.attachShader(M,T),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function A(E){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(M).trim(),C=s.getShaderInfoLog(R).trim(),N=s.getShaderInfoLog(T).trim();let z=!0,B=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,R,T);else{const V=yf(s,R,"vertex"),U=yf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+V+`
`+U)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(C===""||N==="")&&(B=!1);B&&(E.diagnostics={runnable:z,programLog:L,vertexShader:{log:C,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(R),s.deleteShader(T),w=new ga(s,M),b=ly(s,M)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,ey)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=T,this}let My=0;class Sy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new by(e),t.set(e,n)),n}}class by{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}}function Ey(i,e,t,n,s,r,o){const a=new xu,c=new Sy,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,E,L,C){const N=L.fog,z=C.geometry,B=b.isMeshStandardMaterial?L.environment:null,V=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),U=V&&V.mapping===Oa?V.image.height:null,k=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=G!==void 0?G.length:0;let se=0;z.morphAttributes.position!==void 0&&(se=1),z.morphAttributes.normal!==void 0&&(se=2),z.morphAttributes.color!==void 0&&(se=3);let le,H,ee,oe;if(k){const _t=fi[k];le=_t.vertexShader,H=_t.fragmentShader}else le=b.vertexShader,H=b.fragmentShader,c.update(b),ee=c.getVertexShaderID(b),oe=c.getFragmentShaderID(b);const Q=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),_e=C.isInstancedMesh===!0,we=C.isBatchedMesh===!0,We=!!b.map,J=!!b.matcap,ae=!!V,O=!!b.aoMap,ve=!!b.lightMap,ue=!!b.bumpMap,Ce=!!b.normalMap,me=!!b.displacementMap,Ye=!!b.emissiveMap,Te=!!b.metalnessMap,F=!!b.roughnessMap,P=b.anisotropy>0,K=b.clearcoat>0,ne=b.dispersion>0,ce=b.iridescence>0,ie=b.sheen>0,Be=b.transmission>0,ye=P&&!!b.anisotropyMap,Le=K&&!!b.clearcoatMap,at=K&&!!b.clearcoatNormalMap,de=K&&!!b.clearcoatRoughnessMap,Ne=ce&&!!b.iridescenceMap,Xe=ce&&!!b.iridescenceThicknessMap,je=ie&&!!b.sheenColorMap,Ue=ie&&!!b.sheenRoughnessMap,ct=!!b.specularMap,nt=!!b.specularColorMap,wt=!!b.specularIntensityMap,X=Be&&!!b.transmissionMap,Me=Be&&!!b.thicknessMap,te=!!b.gradientMap,re=!!b.alphaMap,Ae=b.alphaTest>0,be=!!b.alphaHash,et=!!b.extensions;let Dt=Ni;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Dt=i.toneMapping);const tn={shaderID:k,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:H,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:we,batchingColor:we&&C._colorsTexture!==null,instancing:_e,instancingColor:_e&&C.instanceColor!==null,instancingMorph:_e&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:vn,alphaToCoverage:!!b.alphaToCoverage,map:We,matcap:J,envMap:ae,envMapMode:ae&&V.mapping,envMapCubeUVHeight:U,aoMap:O,lightMap:ve,bumpMap:ue,normalMap:Ce,displacementMap:f&&me,emissiveMap:Ye,normalMapObjectSpace:Ce&&b.normalMapType===t0,normalMapTangentSpace:Ce&&b.normalMapType===mu,metalnessMap:Te,roughnessMap:F,anisotropy:P,anisotropyMap:ye,clearcoat:K,clearcoatMap:Le,clearcoatNormalMap:at,clearcoatRoughnessMap:de,dispersion:ne,iridescence:ce,iridescenceMap:Ne,iridescenceThicknessMap:Xe,sheen:ie,sheenColorMap:je,sheenRoughnessMap:Ue,specularMap:ct,specularColorMap:nt,specularIntensityMap:wt,transmission:Be,transmissionMap:X,thicknessMap:Me,gradientMap:te,opaque:b.transparent===!1&&b.blending===ir&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:Ae,alphaHash:be,combine:b.combine,mapUv:We&&M(b.map.channel),aoMapUv:O&&M(b.aoMap.channel),lightMapUv:ve&&M(b.lightMap.channel),bumpMapUv:ue&&M(b.bumpMap.channel),normalMapUv:Ce&&M(b.normalMap.channel),displacementMapUv:me&&M(b.displacementMap.channel),emissiveMapUv:Ye&&M(b.emissiveMap.channel),metalnessMapUv:Te&&M(b.metalnessMap.channel),roughnessMapUv:F&&M(b.roughnessMap.channel),anisotropyMapUv:ye&&M(b.anisotropyMap.channel),clearcoatMapUv:Le&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:je&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&M(b.sheenRoughnessMap.channel),specularMapUv:ct&&M(b.specularMap.channel),specularColorMapUv:nt&&M(b.specularColorMap.channel),specularIntensityMapUv:wt&&M(b.specularIntensityMap.channel),transmissionMapUv:X&&M(b.transmissionMap.channel),thicknessMapUv:Me&&M(b.thicknessMap.channel),alphaMapUv:re&&M(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ce||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(We||re),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ge,skinning:C.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:We&&b.map.isVideoTexture===!0&&lt.getTransfer(b.map.colorSpace)===St,decodeVideoTextureEmissive:Ye&&b.emissiveMap.isVideoTexture===!0&&lt.getTransfer(b.emissiveMap.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ct,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:et&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&b.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return tn.vertexUv1s=l.has(1),tn.vertexUv2s=l.has(2),tn.vertexUv3s=l.has(3),l.clear(),tn}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(x(y,b),_(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function x(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function _(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const y=g[b.type];let E;if(y){const L=fi[y];E=Y0.clone(L.uniforms)}else E=b.uniforms;return E}function R(b,y){let E;for(let L=0,C=u.length;L<C;L++){const N=u[L];if(N.cacheKey===y){E=N,++E.usedTimes;break}}return E===void 0&&(E=new yy(i,y,b,r),u.push(E)),E}function T(b){if(--b.usedTimes===0){const y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:w}}function wy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ty(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,M,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:M,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=M,p.group=m),e++,p}function a(h,f,d,g,M,m){const p=o(h,f,d,g,M,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,M,m){const p=o(h,f,d,g,M,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Ty),n.length>1&&n.sort(f||wf),s.length>1&&s.sort(f||wf)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Ay(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Tf,i.set(n,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ry(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ee};break;case"SpotLight":t={position:new I,direction:new I,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Cy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Py=0;function Ly(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iy(i){const e=new Ry,t=Cy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new Oe,o=new Oe;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,M=0,m=0,p=0,x=0,_=0,v=0,R=0,T=0,A=0;l.sort(Ly);for(let b=0,y=l.length;b<y;b++){const E=l[b],L=E.color,C=E.intensity,N=E.distance,z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=L.r*C,h+=L.g*C,f+=L.b*C;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],C);A++}else if(E.isDirectionalLight){const B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const V=E.shadow,U=t.get(E);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=E.shadow.matrix,x++}n.directional[d]=B,d++}else if(E.isSpotLight){const B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(L).multiplyScalar(C),B.distance=N,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[M]=B;const V=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,V.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[M]=V.matrix,E.castShadow){const U=t.get(E);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[M]=U,n.spotShadowMap[M]=z,v++}M++}else if(E.isRectAreaLight){const B=e.get(E);B.color.copy(L).multiplyScalar(C),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=B,m++}else if(E.isPointLight){const B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const V=E.shadow,U=t.get(E);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=E.shadow.matrix,_++}n.point[g]=B,g++}else if(E.isHemisphereLight){const B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(C),B.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==M||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==x||w.numPointShadows!==_||w.numSpotShadows!==v||w.numSpotMaps!==R||w.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,w.directionalLength=d,w.pointLength=g,w.spotLength=M,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=x,w.numPointShadows=_,w.numSpotShadows=v,w.numSpotMaps=R,w.numLightProbes=A,n.version=Py++)}function c(l,u){let h=0,f=0,d=0,g=0,M=0;const m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const _=l[p];if(_.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),M++}}}return{setup:a,setupView:c,state:n}}function Af(i){const e=new Iy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Dy(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Af(i),e.set(s,[a])):r>=o.length?(a=new Af(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fy(i,e,t){let n=new Mu;const s=new he,r=new he,o=new dt,a=new Lu({depthPacking:pu}),c=new Fm,l={},u=t.maxTextureSize,h={[gi]:en,[en]:gi,[Ct]:Ct},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Ny,fragmentShader:Uy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new xt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let p=this.type;this.render=function(T,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ss),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const C=p!==Ri&&this.type===Ri,N=p===Ri&&this.type!==Ri;for(let z=0,B=T.length;z<B;z++){const V=T[z],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const k=U.getFrameExtents();if(s.multiply(k),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,U.mapSize.y=r.y)),U.map===null||C===!0||N===!0){const j=this.type!==Ri?{minFilter:_n,magFilter:_n}:{};U.map!==null&&U.map.dispose(),U.map=new zi(s.x,s.y,j),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const G=U.getViewportCount();for(let j=0;j<G;j++){const se=U.getViewport(j);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),L.viewport(o),U.updateMatrices(V,j),n=U.getFrustum(),v(A,w,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===Ri&&x(U,w),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,E)};function x(T,A){const w=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,w,f,M,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,w,d,M,null)}function _(T,A,w,b){let y=null;const E=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)y=E;else if(y=w.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const L=y.uuid,C=A.uuid;let N=l[L];N===void 0&&(N={},l[L]=N);let z=N[C];z===void 0&&(z=y.clone(),N[C]=z,A.addEventListener("dispose",R)),y=z}if(y.visible=A.visible,y.wireframe=A.wireframe,b===Ri?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=i.properties.get(y);L.light=w}return y}function v(T,A,w,b,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Ri)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const C=e.update(T),N=T.material;if(Array.isArray(N)){const z=C.groups;for(let B=0,V=z.length;B<V;B++){const U=z[B],k=N[U.materialIndex];if(k&&k.visible){const G=_(T,k,b,y);T.onBeforeShadow(i,T,A,w,C,G,U),i.renderBufferDirect(w,null,C,G,T,U),T.onAfterShadow(i,T,A,w,C,G,U)}}}else if(N.visible){const z=_(T,N,b,y);T.onBeforeShadow(i,T,A,w,C,z,null),i.renderBufferDirect(w,null,C,z,T,null),T.onAfterShadow(i,T,A,w,C,z,null)}}const L=T.children;for(let C=0,N=L.length;C<N;C++)v(L[C],A,w,b,y)}function R(T){T.target.removeEventListener("dispose",R);for(const w in l){const b=l[w],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Oy={[ol]:al,[cl]:hl,[ll]:fl,[cr]:ul,[al]:ol,[hl]:cl,[fl]:ll,[ul]:cr};function By(i,e){function t(){let X=!1;const Me=new dt;let te=null;const re=new dt(0,0,0,0);return{setMask:function(Ae){te!==Ae&&!X&&(i.colorMask(Ae,Ae,Ae,Ae),te=Ae)},setLocked:function(Ae){X=Ae},setClear:function(Ae,be,et,Dt,tn){tn===!0&&(Ae*=Dt,be*=Dt,et*=Dt),Me.set(Ae,be,et,Dt),re.equals(Me)===!1&&(i.clearColor(Ae,be,et,Dt),re.copy(Me))},reset:function(){X=!1,te=null,re.set(-1,0,0,0)}}}function n(){let X=!1,Me=!1,te=null,re=null,Ae=null;return{setReversed:function(be){if(Me!==be){const et=e.get("EXT_clip_control");Me?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const Dt=Ae;Ae=null,this.setClear(Dt)}Me=be},getReversed:function(){return Me},setTest:function(be){be?Q(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(be){te!==be&&!X&&(i.depthMask(be),te=be)},setFunc:function(be){if(Me&&(be=Oy[be]),re!==be){switch(be){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=be}},setLocked:function(be){X=be},setClear:function(be){Ae!==be&&(Me&&(be=1-be),i.clearDepth(be),Ae=be)},reset:function(){X=!1,te=null,re=null,Ae=null,Me=!1}}}function s(){let X=!1,Me=null,te=null,re=null,Ae=null,be=null,et=null,Dt=null,tn=null;return{setTest:function(_t){X||(_t?Q(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(_t){Me!==_t&&!X&&(i.stencilMask(_t),Me=_t)},setFunc:function(_t,Wn,yi){(te!==_t||re!==Wn||Ae!==yi)&&(i.stencilFunc(_t,Wn,yi),te=_t,re=Wn,Ae=yi)},setOp:function(_t,Wn,yi){(be!==_t||et!==Wn||Dt!==yi)&&(i.stencilOp(_t,Wn,yi),be=_t,et=Wn,Dt=yi)},setLocked:function(_t){X=_t},setClear:function(_t){tn!==_t&&(i.clearStencil(_t),tn=_t)},reset:function(){X=!1,Me=null,te=null,re=null,Ae=null,be=null,et=null,Dt=null,tn=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,x=null,_=null,v=null,R=null,T=null,A=new Ee(0,0,0),w=0,b=!1,y=null,E=null,L=null,C=null,N=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,V=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=V>=2);let k=null,G={};const j=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),le=new dt().fromArray(j),H=new dt().fromArray(se);function ee(X,Me,te,re){const Ae=new Uint8Array(4),be=i.createTexture();i.bindTexture(X,be),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<te;et++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Me+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return be}const oe={};oe[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(cr),ue(!1),Ce(sh),Q(i.CULL_FACE),O(ss);function Q(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function ge(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function _e(X,Me){return h[X]!==Me?(i.bindFramebuffer(X,Me),h[X]=Me,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function we(X,Me){let te=d,re=!1;if(X){te=f.get(Me),te===void 0&&(te=[],f.set(Me,te));const Ae=X.textures;if(te.length!==Ae.length||te[0]!==i.COLOR_ATTACHMENT0){for(let be=0,et=Ae.length;be<et;be++)te[be]=i.COLOR_ATTACHMENT0+be;te.length=Ae.length,re=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,re=!0);re&&i.drawBuffers(te)}function We(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const J={[vs]:i.FUNC_ADD,[Tp]:i.FUNC_SUBTRACT,[Ap]:i.FUNC_REVERSE_SUBTRACT};J[Rp]=i.MIN,J[Cp]=i.MAX;const ae={[Pp]:i.ZERO,[Lp]:i.ONE,[Ip]:i.SRC_COLOR,[sl]:i.SRC_ALPHA,[Bp]:i.SRC_ALPHA_SATURATE,[Fp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Dp]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Hp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(X,Me,te,re,Ae,be,et,Dt,tn,_t){if(X===ss){M===!0&&(ge(i.BLEND),M=!1);return}if(M===!1&&(Q(i.BLEND),M=!0),X!==wp){if(X!==m||_t!==b){if((p!==vs||v!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,v=vs),_t)switch(X){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}x=null,_=null,R=null,T=null,A.set(0,0,0),w=0,m=X,b=_t}return}Ae=Ae||Me,be=be||te,et=et||re,(Me!==p||Ae!==v)&&(i.blendEquationSeparate(J[Me],J[Ae]),p=Me,v=Ae),(te!==x||re!==_||be!==R||et!==T)&&(i.blendFuncSeparate(ae[te],ae[re],ae[be],ae[et]),x=te,_=re,R=be,T=et),(Dt.equals(A)===!1||tn!==w)&&(i.blendColor(Dt.r,Dt.g,Dt.b,tn),A.copy(Dt),w=tn),m=X,b=!1}function ve(X,Me){X.side===Ct?ge(i.CULL_FACE):Q(i.CULL_FACE);let te=X.side===en;Me&&(te=!te),ue(te),X.blending===ir&&X.transparent===!1?O(ss):O(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const re=X.stencilWrite;a.setTest(re),re&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ye(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(X){y!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),y=X)}function Ce(X){X!==bp?(Q(i.CULL_FACE),X!==E&&(X===sh?i.cullFace(i.BACK):X===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),E=X}function me(X){X!==L&&(B&&i.lineWidth(X),L=X)}function Ye(X,Me,te){X?(Q(i.POLYGON_OFFSET_FILL),(C!==Me||N!==te)&&(i.polygonOffset(Me,te),C=Me,N=te)):ge(i.POLYGON_OFFSET_FILL)}function Te(X){X?Q(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function F(X){X===void 0&&(X=i.TEXTURE0+z-1),k!==X&&(i.activeTexture(X),k=X)}function P(X,Me,te){te===void 0&&(k===null?te=i.TEXTURE0+z-1:te=k);let re=G[te];re===void 0&&(re={type:void 0,texture:void 0},G[te]=re),(re.type!==X||re.texture!==Me)&&(k!==te&&(i.activeTexture(te),k=te),i.bindTexture(X,Me||oe[X]),re.type=X,re.texture=Me)}function K(){const X=G[k];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xe(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function je(X){le.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),le.copy(X))}function Ue(X){H.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),H.copy(X))}function ct(X,Me){let te=l.get(Me);te===void 0&&(te=new WeakMap,l.set(Me,te));let re=te.get(X);re===void 0&&(re=i.getUniformBlockIndex(Me,X.name),te.set(X,re))}function nt(X,Me){const re=l.get(Me).get(X);c.get(Me)!==re&&(i.uniformBlockBinding(Me,re,X.__bindingPointIndex),c.set(Me,re))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,G={},h={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,x=null,_=null,v=null,R=null,T=null,A=new Ee(0,0,0),w=0,b=!1,y=null,E=null,L=null,C=null,N=null,le.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ge,bindFramebuffer:_e,drawBuffers:we,useProgram:We,setBlending:O,setMaterial:ve,setFlipSided:ue,setCullFace:Ce,setLineWidth:me,setPolygonOffset:Ye,setScissorTest:Te,activeTexture:F,bindTexture:P,unbindTexture:K,compressedTexImage2D:ne,compressedTexImage3D:ce,texImage2D:Ne,texImage3D:Xe,updateUBOMapping:ct,uniformBlockBinding:nt,texStorage2D:at,texStorage3D:de,texSubImage2D:ie,texSubImage3D:Be,compressedTexSubImage2D:ye,compressedTexSubImage3D:Le,scissor:je,viewport:Ue,reset:wt}}function zy(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,P){return d?new OffscreenCanvas(F,P):to("canvas")}function M(F,P,K){let ne=1;const ce=Te(F);if((ce.width>K||ce.height>K)&&(ne=K/Math.max(ce.width,ce.height)),ne<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ie=Math.floor(ne*ce.width),Be=Math.floor(ne*ce.height);h===void 0&&(h=g(ie,Be));const ye=P?g(ie,Be):h;return ye.width=ie,ye.height=Be,ye.getContext("2d").drawImage(F,0,0,ie,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ie+"x"+Be+")."),ye}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function x(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(F,P,K,ne,ce=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ie=P;if(P===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8)),P===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),P===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8)),P===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),P===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),P===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),P===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),P===i.RGBA){const Be=ce?ba:lt.getTransfer(ne);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=Be===St?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(F,P){let K;return F?P===null||P===bs||P===hr?K=i.DEPTH24_STENCIL8:P===ei?K=i.DEPTH32F_STENCIL8:P===Jr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===bs||P===hr?K=i.DEPTH_COMPONENT24:P===ei?K=i.DEPTH_COMPONENT32F:P===Jr&&(K=i.DEPTH_COMPONENT16),K}function R(F,P){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==_n&&F.minFilter!==gn?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function T(F){const P=F.target;P.removeEventListener("dispose",T),w(P),P.isVideoTexture&&u.delete(P)}function A(F){const P=F.target;P.removeEventListener("dispose",A),y(P)}function w(F){const P=n.get(F);if(P.__webglInit===void 0)return;const K=F.source,ne=f.get(K);if(ne){const ce=ne[P.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(F),Object.keys(ne).length===0&&f.delete(K)}n.remove(F)}function b(F){const P=n.get(F);i.deleteTexture(P.__webglTexture);const K=F.source,ne=f.get(K);delete ne[P.__cacheKey],o.memory.textures--}function y(F){const P=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(P.__webglFramebuffer[ne]))for(let ce=0;ce<P.__webglFramebuffer[ne].length;ce++)i.deleteFramebuffer(P.__webglFramebuffer[ne][ce]);else i.deleteFramebuffer(P.__webglFramebuffer[ne]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ne])}else{if(Array.isArray(P.__webglFramebuffer))for(let ne=0;ne<P.__webglFramebuffer.length;ne++)i.deleteFramebuffer(P.__webglFramebuffer[ne]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ne=0;ne<P.__webglColorRenderbuffer.length;ne++)P.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ne]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const K=F.textures;for(let ne=0,ce=K.length;ne<ce;ne++){const ie=n.get(K[ne]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(K[ne])}n.remove(F)}let E=0;function L(){E=0}function C(){const F=E;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),E+=1,F}function N(F){const P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function z(F,P){const K=n.get(F);if(F.isVideoTexture&&me(F),F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){const ne=F.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(K,F,P);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+P)}function B(F,P){const K=n.get(F);if(F.version>0&&K.__version!==F.version){H(K,F,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+P)}function V(F,P){const K=n.get(F);if(F.version>0&&K.__version!==F.version){H(K,F,P);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+P)}function U(F,P){const K=n.get(F);if(F.version>0&&K.__version!==F.version){ee(K,F,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+P)}const k={[Oi]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},G={[_n]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},j={[n0]:i.NEVER,[c0]:i.ALWAYS,[i0]:i.LESS,[dd]:i.LEQUAL,[s0]:i.EQUAL,[a0]:i.GEQUAL,[r0]:i.GREATER,[o0]:i.NOTEQUAL};function se(F,P){if(P.type===ei&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===gn||P.magFilter===ua||P.magFilter===kr||P.magFilter===zn||P.minFilter===gn||P.minFilter===ua||P.minFilter===kr||P.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,k[P.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,k[P.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,k[P.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,G[P.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,G[P.minFilter]),P.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,j[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===_n||P.minFilter!==kr&&P.minFilter!==zn||P.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function le(F,P){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",T));const ne=P.source;let ce=f.get(ne);ce===void 0&&(ce={},f.set(ne,ce));const ie=N(P);if(ie!==F.__cacheKey){ce[ie]===void 0&&(ce[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ce[ie].usedTimes++;const Be=ce[F.__cacheKey];Be!==void 0&&(ce[F.__cacheKey].usedTimes--,Be.usedTimes===0&&b(P)),F.__cacheKey=ie,F.__webglTexture=ce[ie].texture}return K}function H(F,P,K){let ne=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ne=i.TEXTURE_3D);const ce=le(F,P),ie=P.source;t.bindTexture(ne,F.__webglTexture,i.TEXTURE0+K);const Be=n.get(ie);if(ie.version!==Be.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);const ye=lt.getPrimaries(lt.workingColorSpace),Le=P.colorSpace===Ji?null:lt.getPrimaries(P.colorSpace),at=P.colorSpace===Ji||ye===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let de=M(P.image,!1,s.maxTextureSize);de=Ye(P,de);const Ne=r.convert(P.format,P.colorSpace),Xe=r.convert(P.type);let je=_(P.internalFormat,Ne,Xe,P.colorSpace,P.isVideoTexture);se(ne,P);let Ue;const ct=P.mipmaps,nt=P.isVideoTexture!==!0,wt=Be.__version===void 0||ce===!0,X=ie.dataReady,Me=R(P,de);if(P.isDepthTexture)je=v(P.format===fr,P.type),wt&&(nt?t.texStorage2D(i.TEXTURE_2D,1,je,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,je,de.width,de.height,0,Ne,Xe,null));else if(P.isDataTexture)if(ct.length>0){nt&&wt&&t.texStorage2D(i.TEXTURE_2D,Me,je,ct[0].width,ct[0].height);for(let te=0,re=ct.length;te<re;te++)Ue=ct[te],nt?X&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ue.width,Ue.height,Ne,Xe,Ue.data):t.texImage2D(i.TEXTURE_2D,te,je,Ue.width,Ue.height,0,Ne,Xe,Ue.data);P.generateMipmaps=!1}else nt?(wt&&t.texStorage2D(i.TEXTURE_2D,Me,je,de.width,de.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,Ne,Xe,de.data)):t.texImage2D(i.TEXTURE_2D,0,je,de.width,de.height,0,Ne,Xe,de.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){nt&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,je,ct[0].width,ct[0].height,de.depth);for(let te=0,re=ct.length;te<re;te++)if(Ue=ct[te],P.format!==kn)if(Ne!==null)if(nt){if(X)if(P.layerUpdates.size>0){const Ae=sf(Ue.width,Ue.height,P.format,P.type);for(const be of P.layerUpdates){const et=Ue.data.subarray(be*Ae/Ue.data.BYTES_PER_ELEMENT,(be+1)*Ae/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,be,Ue.width,Ue.height,1,Ne,et)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ue.width,Ue.height,de.depth,Ne,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,je,Ue.width,Ue.height,de.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ue.width,Ue.height,de.depth,Ne,Xe,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,je,Ue.width,Ue.height,de.depth,0,Ne,Xe,Ue.data)}else{nt&&wt&&t.texStorage2D(i.TEXTURE_2D,Me,je,ct[0].width,ct[0].height);for(let te=0,re=ct.length;te<re;te++)Ue=ct[te],P.format!==kn?Ne!==null?nt?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Ue.width,Ue.height,Ne,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,te,je,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?X&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ue.width,Ue.height,Ne,Xe,Ue.data):t.texImage2D(i.TEXTURE_2D,te,je,Ue.width,Ue.height,0,Ne,Xe,Ue.data)}else if(P.isDataArrayTexture)if(nt){if(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,je,de.width,de.height,de.depth),X)if(P.layerUpdates.size>0){const te=sf(de.width,de.height,P.format,P.type);for(const re of P.layerUpdates){const Ae=de.data.subarray(re*te/de.data.BYTES_PER_ELEMENT,(re+1)*te/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,Ne,Xe,Ae)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ne,Xe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,je,de.width,de.height,de.depth,0,Ne,Xe,de.data);else if(P.isData3DTexture)nt?(wt&&t.texStorage3D(i.TEXTURE_3D,Me,je,de.width,de.height,de.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ne,Xe,de.data)):t.texImage3D(i.TEXTURE_3D,0,je,de.width,de.height,de.depth,0,Ne,Xe,de.data);else if(P.isFramebufferTexture){if(wt)if(nt)t.texStorage2D(i.TEXTURE_2D,Me,je,de.width,de.height);else{let te=de.width,re=de.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,je,te,re,0,Ne,Xe,null),te>>=1,re>>=1}}else if(ct.length>0){if(nt&&wt){const te=Te(ct[0]);t.texStorage2D(i.TEXTURE_2D,Me,je,te.width,te.height)}for(let te=0,re=ct.length;te<re;te++)Ue=ct[te],nt?X&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ne,Xe,Ue):t.texImage2D(i.TEXTURE_2D,te,je,Ne,Xe,Ue);P.generateMipmaps=!1}else if(nt){if(wt){const te=Te(de);t.texStorage2D(i.TEXTURE_2D,Me,je,te.width,te.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Xe,de)}else t.texImage2D(i.TEXTURE_2D,0,je,Ne,Xe,de);m(P)&&p(ne),Be.__version=ie.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function ee(F,P,K){if(P.image.length!==6)return;const ne=le(F,P),ce=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);const ie=n.get(ce);if(ce.version!==ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+K);const Be=lt.getPrimaries(lt.workingColorSpace),ye=P.colorSpace===Ji?null:lt.getPrimaries(P.colorSpace),Le=P.colorSpace===Ji||Be===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const at=P.isCompressedTexture||P.image[0].isCompressedTexture,de=P.image[0]&&P.image[0].isDataTexture,Ne=[];for(let re=0;re<6;re++)!at&&!de?Ne[re]=M(P.image[re],!0,s.maxCubemapSize):Ne[re]=de?P.image[re].image:P.image[re],Ne[re]=Ye(P,Ne[re]);const Xe=Ne[0],je=r.convert(P.format,P.colorSpace),Ue=r.convert(P.type),ct=_(P.internalFormat,je,Ue,P.colorSpace),nt=P.isVideoTexture!==!0,wt=ie.__version===void 0||ne===!0,X=ce.dataReady;let Me=R(P,Xe);se(i.TEXTURE_CUBE_MAP,P);let te;if(at){nt&&wt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,ct,Xe.width,Xe.height);for(let re=0;re<6;re++){te=Ne[re].mipmaps;for(let Ae=0;Ae<te.length;Ae++){const be=te[Ae];P.format!==kn?je!==null?nt?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,be.width,be.height,je,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,ct,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,be.width,be.height,je,Ue,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,ct,be.width,be.height,0,je,Ue,be.data)}}}else{if(te=P.mipmaps,nt&&wt){te.length>0&&Me++;const re=Te(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,ct,re.width,re.height)}for(let re=0;re<6;re++)if(de){nt?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ne[re].width,Ne[re].height,je,Ue,Ne[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ct,Ne[re].width,Ne[re].height,0,je,Ue,Ne[re].data);for(let Ae=0;Ae<te.length;Ae++){const et=te[Ae].image[re].image;nt?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,et.width,et.height,je,Ue,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,ct,et.width,et.height,0,je,Ue,et.data)}}else{nt?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,je,Ue,Ne[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ct,je,Ue,Ne[re]);for(let Ae=0;Ae<te.length;Ae++){const be=te[Ae];nt?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,je,Ue,be.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,ct,je,Ue,be.image[re])}}}m(P)&&p(i.TEXTURE_CUBE_MAP),ie.__version=ce.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function oe(F,P,K,ne,ce,ie){const Be=r.convert(K.format,K.colorSpace),ye=r.convert(K.type),Le=_(K.internalFormat,Be,ye,K.colorSpace),at=n.get(P),de=n.get(K);if(de.__renderTarget=P,!at.__hasExternalTextures){const Ne=Math.max(1,P.width>>ie),Xe=Math.max(1,P.height>>ie);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ie,Le,Ne,Xe,P.depth,0,Be,ye,null):t.texImage2D(ce,ie,Le,Ne,Xe,0,Be,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ce(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ce,de.__webglTexture,0,ue(P)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ce,de.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(F,P,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),P.depthBuffer){const ne=P.depthTexture,ce=ne&&ne.isDepthTexture?ne.type:null,ie=v(P.stencilBuffer,ce),Be=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ue(P);Ce(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ie,P.width,P.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ie,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ie,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,F)}else{const ne=P.textures;for(let ce=0;ce<ne.length;ce++){const ie=ne[ce],Be=r.convert(ie.format,ie.colorSpace),ye=r.convert(ie.type),Le=_(ie.internalFormat,Be,ye,ie.colorSpace),at=ue(P);K&&Ce(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Le,P.width,P.height):Ce(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Le,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Le,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(F,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(P.depthTexture);ne.__renderTarget=P,(!ne.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),z(P.depthTexture,0);const ce=ne.__webglTexture,ie=ue(P);if(P.depthTexture.format===sr)Ce(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(P.depthTexture.format===fr)Ce(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function _e(F){const P=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){const ne=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ne){const ce=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ne.removeEventListener("dispose",ce)};ne.addEventListener("dispose",ce),P.__depthDisposeCallback=ce}P.__boundDepthTexture=ne}if(F.depthTexture&&!P.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ge(P.__webglFramebuffer,F)}else if(K){P.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ne]),P.__webglDepthbuffer[ne]===void 0)P.__webglDepthbuffer[ne]=i.createRenderbuffer(),Q(P.__webglDepthbuffer[ne],F,!1);else{const ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=P.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Q(P.__webglDepthbuffer,F,!1);else{const ne=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(F,P,K){const ne=n.get(F);P!==void 0&&oe(ne.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&_e(F)}function We(F){const P=F.texture,K=n.get(F),ne=n.get(P);F.addEventListener("dispose",A);const ce=F.textures,ie=F.isWebGLCubeRenderTarget===!0,Be=ce.length>1;if(Be||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=P.version,o.memory.textures++),ie){K.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer[ye]=[];for(let Le=0;Le<P.mipmaps.length;Le++)K.__webglFramebuffer[ye][Le]=i.createFramebuffer()}else K.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer=[];for(let ye=0;ye<P.mipmaps.length;ye++)K.__webglFramebuffer[ye]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Be)for(let ye=0,Le=ce.length;ye<Le;ye++){const at=n.get(ce[ye]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ce(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ye=0;ye<ce.length;ye++){const Le=ce[ye];K.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ye]);const at=r.convert(Le.format,Le.colorSpace),de=r.convert(Le.type),Ne=_(Le.internalFormat,at,de,Le.colorSpace,F.isXRRenderTarget===!0),Xe=ue(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ne,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,K.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(K.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),se(i.TEXTURE_CUBE_MAP,P);for(let ye=0;ye<6;ye++)if(P.mipmaps&&P.mipmaps.length>0)for(let Le=0;Le<P.mipmaps.length;Le++)oe(K.__webglFramebuffer[ye][Le],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Le);else oe(K.__webglFramebuffer[ye],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ye=0,Le=ce.length;ye<Le;ye++){const at=ce[ye],de=n.get(at);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),se(i.TEXTURE_2D,at),oe(K.__webglFramebuffer,F,at,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),m(at)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ye=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ne.__webglTexture),se(ye,P),P.mipmaps&&P.mipmaps.length>0)for(let Le=0;Le<P.mipmaps.length;Le++)oe(K.__webglFramebuffer[Le],F,P,i.COLOR_ATTACHMENT0,ye,Le);else oe(K.__webglFramebuffer,F,P,i.COLOR_ATTACHMENT0,ye,0);m(P)&&p(ye),t.unbindTexture()}F.depthBuffer&&_e(F)}function J(F){const P=F.textures;for(let K=0,ne=P.length;K<ne;K++){const ce=P[K];if(m(ce)){const ie=x(F),Be=n.get(ce).__webglTexture;t.bindTexture(ie,Be),p(ie),t.unbindTexture()}}}const ae=[],O=[];function ve(F){if(F.samples>0){if(Ce(F)===!1){const P=F.textures,K=F.width,ne=F.height;let ce=i.COLOR_BUFFER_BIT;const ie=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(F),ye=P.length>1;if(ye)for(let Le=0;Le<P.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Le=0;Le<P.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);const at=n.get(P[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,K,ne,0,0,K,ne,ce,i.NEAREST),c===!0&&(ae.length=0,O.length=0,ae.push(i.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ae.push(ie),O.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Le=0;Le<P.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);const at=n.get(P[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const P=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ue(F){return Math.min(s.maxSamples,F.samples)}function Ce(F){const P=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function me(F){const P=o.render.frame;u.get(F)!==P&&(u.set(F,P),F.update())}function Ye(F,P){const K=F.colorSpace,ne=F.format,ce=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==vn&&K!==Ji&&(lt.getTransfer(K)===St?(ne!==kn||ce!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),P}function Te(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=U,this.rebindTextures=we,this.setupRenderTarget=We,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ce}function ky(i,e){function t(n,s=Ji){let r;const o=lt.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===cu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===au)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===od)return i.ALPHA;if(n===ad)return i.RGB;if(n===kn)return i.RGBA;if(n===cd)return i.LUMINANCE;if(n===ld)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===uu)return i.RED;if(n===hu)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===fu)return i.RG_INTEGER;if(n===du)return i.RGBA_INTEGER;if(n===ha||n===fa||n===da||n===pa)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===vl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ml||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===Ul||n===Fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===Ol||n===Bl||n===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Gy={type:"move"};class Bc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`;class Wy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ht,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ri({vertexShader:Hy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xy extends vr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const M=new Wy,m=t.getContextAttributes();let p=null,x=null;const _=[],v=[],R=new he;let T=null;const A=new Yt;A.viewport=new dt;const w=new Yt;w.viewport=new dt;const b=[A,w],y=new tg;let E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ee=_[H];return ee===void 0&&(ee=new Bc,_[H]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(H){let ee=_[H];return ee===void 0&&(ee=new Bc,_[H]=ee),ee.getGripSpace()},this.getHand=function(H){let ee=_[H];return ee===void 0&&(ee=new Bc,_[H]=ee),ee.getHandSpace()};function C(H){const ee=v.indexOf(H.inputSource);if(ee===-1)return;const oe=_[ee];oe!==void 0&&(oe.update(H.inputSource,H.frame,l||o),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let H=0;H<_.length;H++){const ee=v[H];ee!==null&&(v[H]=null,_[H].disconnect(ee))}E=null,L=null,M.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new zi(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,oe=null,Q=null;m.depth&&(Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?fr:sr,oe=m.stencil?hr:bs);const ge={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new zi(f.textureWidth,f.textureHeight,{format:kn,type:Bi,depthTexture:new Rd(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function z(H){for(let ee=0;ee<H.removed.length;ee++){const oe=H.removed[ee],Q=v.indexOf(oe);Q>=0&&(v[Q]=null,_[Q].disconnect(oe))}for(let ee=0;ee<H.added.length;ee++){const oe=H.added[ee];let Q=v.indexOf(oe);if(Q===-1){for(let _e=0;_e<_.length;_e++)if(_e>=v.length){v.push(oe),Q=_e;break}else if(v[_e]===null){v[_e]=oe,Q=_e;break}if(Q===-1)break}const ge=_[Q];ge&&ge.connect(oe)}}const B=new I,V=new I;function U(H,ee,oe){B.setFromMatrixPosition(ee.matrixWorld),V.setFromMatrixPosition(oe.matrixWorld);const Q=B.distanceTo(V),ge=ee.projectionMatrix.elements,_e=oe.projectionMatrix.elements,we=ge[14]/(ge[10]-1),We=ge[14]/(ge[10]+1),J=(ge[9]+1)/ge[5],ae=(ge[9]-1)/ge[5],O=(ge[8]-1)/ge[0],ve=(_e[8]+1)/_e[0],ue=we*O,Ce=we*ve,me=Q/(-O+ve),Ye=me*-O;if(ee.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ye),H.translateZ(me),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ge[10]===-1)H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Te=we+me,F=We+me,P=ue-Ye,K=Ce+(Q-Ye),ne=J*We/F*Te,ce=ae*We/F*Te;H.projectionMatrix.makePerspective(P,K,ne,ce,Te,F),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function k(H,ee){ee===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ee.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ee=H.near,oe=H.far;M.texture!==null&&(M.depthNear>0&&(ee=M.depthNear),M.depthFar>0&&(oe=M.depthFar)),y.near=w.near=A.near=ee,y.far=w.far=A.far=oe,(E!==y.near||L!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,L=y.far),A.layers.mask=H.layers.mask|2,w.layers.mask=H.layers.mask|4,y.layers.mask=A.layers.mask|w.layers.mask;const Q=H.parent,ge=y.cameras;k(y,Q);for(let _e=0;_e<ge.length;_e++)k(ge[_e],Q);ge.length===2?U(y,A,w):y.projectionMatrix.copy(A.projectionMatrix),G(H,y,Q)};function G(H,ee,oe){oe===null?H.matrix.copy(ee.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(ee.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=dr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let j=null;function se(H,ee){if(u=ee.getViewerPose(l||o),g=ee,u!==null){const oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Q=!1;oe.length!==y.cameras.length&&(y.cameras.length=0,Q=!0);for(let _e=0;_e<oe.length;_e++){const we=oe[_e];let We=null;if(d!==null)We=d.getViewport(we);else{const ae=h.getViewSubImage(f,we);We=ae.viewport,_e===0&&(e.setRenderTargetTextures(x,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(x))}let J=b[_e];J===void 0&&(J=new Yt,J.layers.enable(_e),J.viewport=new dt,b[_e]=J),J.matrix.fromArray(we.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(we.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(We.x,We.y,We.width,We.height),_e===0&&(y.matrix.copy(J.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Q===!0&&y.cameras.push(J)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")){const _e=h.getDepthInformation(oe[0]);_e&&_e.isValid&&_e.texture&&M.init(e,_e,s.renderState)}}for(let oe=0;oe<_.length;oe++){const Q=v[oe],ge=_[oe];Q!==null&&ge!==void 0&&ge.update(Q,ee,l||o)}j&&j(H,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const le=new Hd;le.setAnimationLoop(se),this.setAnimationLoop=function(H){j=H},this.dispose=function(){}}}const ps=new si,qy=new Oe;function Yy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,ps.copy(v),ps.x*=-1,ps.y*=-1,ps.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(ps)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ky(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){const v=_.program;n.uniformBlockBinding(x,v)}function l(x,_){let v=s[x.id];v===void 0&&(g(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",m));const R=_.program;n.updateUBOMapping(x,R);const T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){const _=h();x.__bindingPointIndex=_;const v=i.createBuffer(),R=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const _=s[x.id],v=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=v.length;T<A;T++){const w=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,y=w.length;b<y;b++){const E=w[b];if(d(E,T,b,R)===!0){const L=E.__offset,C=Array.isArray(E.value)?E.value:[E.value];let N=0;for(let z=0;z<C.length;z++){const B=C[z],V=M(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+N,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,N),N+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,v,R){const T=x.value,A=_+"_"+v;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const w=R[A];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return R[A]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(x){const _=x.uniforms;let v=0;const R=16;for(let A=0,w=_.length;A<w;A++){const b=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,E=b.length;y<E;y++){const L=b[y],C=Array.isArray(L.value)?L.value:[L.value];for(let N=0,z=C.length;N<z;N++){const B=C[N],V=M(B),U=v%R,k=U%V.boundary,G=U+k;v+=k,G!==0&&R-G<V.storage&&(v+=R-G),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=V.storage}}}const T=v%R;return T>0&&(v+=R-T),x.__size=v,x.__cache={},this}function M(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Ou{constructor(e={}){const{canvas:t=T0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),M=new Int32Array(4);let m=null,p=null;const x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=Ni,this.toneMappingExposure=1;const v=this;let R=!1,T=0,A=0,w=null,b=-1,y=null;const E=new dt,L=new dt;let C=null;const N=new Ee(0);let z=0,B=t.width,V=t.height,U=1,k=null,G=null;const j=new dt(0,0,B,V),se=new dt(0,0,B,V);let le=!1;const H=new Mu;let ee=!1,oe=!1;const Q=new Oe,ge=new Oe,_e=new I,we=new dt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function ae(){return w===null?U:1}let O=n;function ve(D,q){return t.getContext(D,q)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ru}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){const q="webgl2";if(O=ve(q,D),O===null)throw ve(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ue,Ce,me,Ye,Te,F,P,K,ne,ce,ie,Be,ye,Le,at,de,Ne,Xe,je,Ue,ct,nt,wt,X;function Me(){ue=new sv(O),ue.init(),nt=new ky(O,ue),Ce=new J_(O,ue,e,nt),me=new By(O,ue),Ce.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Ye=new av(O),Te=new wy,F=new zy(O,ue,me,Te,Ce,nt,Ye),P=new ev(v),K=new iv(v),ne=new pg(O),wt=new Z_(O,ne),ce=new rv(O,ne,Ye,wt),ie=new lv(O,ce,ne,Ye),je=new cv(O,Ce,F),de=new Q_(Te),Be=new Ey(v,P,K,ue,Ce,wt,de),ye=new Yy(v,Te),Le=new Ay,at=new Dy(ue),Xe=new j_(v,P,K,me,ie,d,c),Ne=new Fy(v,ie,Ce),X=new Ky(O,Ye,Ce,me),Ue=new $_(O,ue,Ye),ct=new ov(O,ue,Ye),Ye.programs=Be.programs,v.capabilities=Ce,v.extensions=ue,v.properties=Te,v.renderLists=Le,v.shadowMap=Ne,v.state=me,v.info=Ye}Me();const te=new Xy(v,O);this.xr=te,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const D=ue.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ue.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(D){D!==void 0&&(U=D,this.setSize(B,V,!1))},this.getSize=function(D){return D.set(B,V)},this.setSize=function(D,q,Z=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=D,V=q,t.width=Math.floor(D*U),t.height=Math.floor(q*U),Z===!0&&(t.style.width=D+"px",t.style.height=q+"px"),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(B*U,V*U).floor()},this.setDrawingBufferSize=function(D,q,Z){B=D,V=q,U=Z,t.width=Math.floor(D*Z),t.height=Math.floor(q*Z),this.setViewport(0,0,D,q)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(j)},this.setViewport=function(D,q,Z,$){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,q,Z,$),me.viewport(E.copy(j).multiplyScalar(U).round())},this.getScissor=function(D){return D.copy(se)},this.setScissor=function(D,q,Z,$){D.isVector4?se.set(D.x,D.y,D.z,D.w):se.set(D,q,Z,$),me.scissor(L.copy(se).multiplyScalar(U).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(D){me.setScissorTest(le=D)},this.setOpaqueSort=function(D){k=D},this.setTransparentSort=function(D){G=D},this.getClearColor=function(D){return D.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(D=!0,q=!0,Z=!0){let $=0;if(D){let Y=!1;if(w!==null){const fe=w.texture.format;Y=fe===du||fe===fu||fe===hu}if(Y){const fe=w.texture.type,Se=fe===Bi||fe===bs||fe===Jr||fe===hr||fe===cu||fe===lu,De=Xe.getClearColor(),Fe=Xe.getClearAlpha(),Ze=De.r,Je=De.g,He=De.b;Se?(g[0]=Ze,g[1]=Je,g[2]=He,g[3]=Fe,O.clearBufferuiv(O.COLOR,0,g)):(M[0]=Ze,M[1]=Je,M[2]=He,M[3]=Fe,O.clearBufferiv(O.COLOR,0,M))}else $|=O.COLOR_BUFFER_BIT}q&&($|=O.DEPTH_BUFFER_BIT),Z&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Xe.dispose(),Le.dispose(),at.dispose(),Te.dispose(),P.dispose(),K.dispose(),ie.dispose(),wt.dispose(),X.dispose(),Be.dispose(),te.dispose(),te.removeEventListener("sessionstart",$u),te.removeEventListener("sessionend",Ju),as.stop()};function re(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const D=Ye.autoReset,q=Ne.enabled,Z=Ne.autoUpdate,$=Ne.needsUpdate,Y=Ne.type;Me(),Ye.autoReset=D,Ne.enabled=q,Ne.autoUpdate=Z,Ne.needsUpdate=$,Ne.type=Y}function be(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function et(D){const q=D.target;q.removeEventListener("dispose",et),Dt(q)}function Dt(D){tn(D),Te.remove(D)}function tn(D){const q=Te.get(D).programs;q!==void 0&&(q.forEach(function(Z){Be.releaseProgram(Z)}),D.isShaderMaterial&&Be.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,Z,$,Y,fe){q===null&&(q=We);const Se=Y.isMesh&&Y.matrixWorld.determinant()<0,De=_p(D,q,Z,$,Y);me.setMaterial($,Se);let Fe=Z.index,Ze=1;if($.wireframe===!0){if(Fe=ce.getWireframeAttribute(Z),Fe===void 0)return;Ze=2}const Je=Z.drawRange,He=Z.attributes.position;let ut=Je.start*Ze,pt=(Je.start+Je.count)*Ze;fe!==null&&(ut=Math.max(ut,fe.start*Ze),pt=Math.min(pt,(fe.start+fe.count)*Ze)),Fe!==null?(ut=Math.max(ut,0),pt=Math.min(pt,Fe.count)):He!=null&&(ut=Math.max(ut,0),pt=Math.min(pt,He.count));const kt=pt-ut;if(kt<0||kt===1/0)return;wt.setup(Y,$,De,Z,Fe);let Nt,ft=Ue;if(Fe!==null&&(Nt=ne.get(Fe),ft=ct,ft.setIndex(Nt)),Y.isMesh)$.wireframe===!0?(me.setLineWidth($.wireframeLinewidth*ae()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(Y.isLine){let Ve=$.linewidth;Ve===void 0&&(Ve=1),me.setLineWidth(Ve*ae()),Y.isLineSegments?ft.setMode(O.LINES):Y.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else Y.isPoints?ft.setMode(O.POINTS):Y.isSprite&&ft.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ft.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ve=Y._multiDrawStarts,Jt=Y._multiDrawCounts,mt=Y._multiDrawCount,Xn=Fe?ne.get(Fe).bytesPerElement:1,Rs=Te.get($).currentProgram.getUniforms();for(let bn=0;bn<mt;bn++)Rs.setValue(O,"_gl_DrawID",bn),ft.render(Ve[bn]/Xn,Jt[bn])}else if(Y.isInstancedMesh)ft.renderInstances(ut,kt,Y.count);else if(Z.isInstancedBufferGeometry){const Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Jt=Math.min(Z.instanceCount,Ve);ft.renderInstances(ut,kt,Jt)}else ft.render(ut,kt)};function _t(D,q,Z){D.transparent===!0&&D.side===Ct&&D.forceSinglePass===!1?(D.side=en,D.needsUpdate=!0,vo(D,q,Z),D.side=gi,D.needsUpdate=!0,vo(D,q,Z),D.side=Ct):vo(D,q,Z)}this.compile=function(D,q,Z=null){Z===null&&(Z=D),p=at.get(Z),p.init(q),_.push(p),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),D!==Z&&D.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const $=new Set;return D.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const fe=Y.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){const De=fe[Se];_t(De,Z,Y),$.add(De)}else _t(fe,Z,Y),$.add(fe)}),_.pop(),p=null,$},this.compileAsync=function(D,q,Z=null){const $=this.compile(D,q,Z);return new Promise(Y=>{function fe(){if($.forEach(function(Se){Te.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){Y(D);return}setTimeout(fe,10)}ue.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Wn=null;function yi(D){Wn&&Wn(D)}function $u(){as.stop()}function Ju(){as.start()}const as=new Hd;as.setAnimationLoop(yi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(D){Wn=D,te.setAnimationLoop(D),D===null?as.stop():as.start()},te.addEventListener("sessionstart",$u),te.addEventListener("sessionend",Ju),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(q),q=te.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,q,w),p=at.get(D,_.length),p.init(q),_.push(p),ge.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H.setFromProjectionMatrix(ge),oe=this.localClippingEnabled,ee=de.init(this.clippingPlanes,oe),m=Le.get(D,x.length),m.init(),x.push(m),te.enabled===!0&&te.isPresenting===!0){const fe=v.xr.getDepthSensingMesh();fe!==null&&ec(fe,q,-1/0,v.sortObjects)}ec(D,q,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(k,G),J=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,J&&Xe.addToRenderList(m,D),this.info.render.frame++,ee===!0&&de.beginShadows();const Z=p.state.shadowsArray;Ne.render(Z,D,q),ee===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){const fe=q.cameras;if(Y.length>0)for(let Se=0,De=fe.length;Se<De;Se++){const Fe=fe[Se];eh($,Y,D,Fe)}J&&Xe.render(D);for(let Se=0,De=fe.length;Se<De;Se++){const Fe=fe[Se];Qu(m,D,Fe,Fe.viewport)}}else Y.length>0&&eh($,Y,D,q),J&&Xe.render(D),Qu(m,D,q);w!==null&&(F.updateMultisampleRenderTarget(w),F.updateRenderTargetMipmap(w)),D.isScene===!0&&D.onAfterRender(v,D,q),wt.resetDefaultState(),b=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],ee===!0&&de.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ec(D,q,Z,$){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)Z=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||H.intersectsSprite(D)){$&&we.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ge);const Se=ie.update(D),De=D.material;De.visible&&m.push(D,Se,De,Z,we.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||H.intersectsObject(D))){const Se=ie.update(D),De=D.material;if($&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),we.copy(D.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),we.copy(Se.boundingSphere.center)),we.applyMatrix4(D.matrixWorld).applyMatrix4(ge)),Array.isArray(De)){const Fe=Se.groups;for(let Ze=0,Je=Fe.length;Ze<Je;Ze++){const He=Fe[Ze],ut=De[He.materialIndex];ut&&ut.visible&&m.push(D,Se,ut,Z,we.z,He)}}else De.visible&&m.push(D,Se,De,Z,we.z,null)}}const fe=D.children;for(let Se=0,De=fe.length;Se<De;Se++)ec(fe[Se],q,Z,$)}function Qu(D,q,Z,$){const Y=D.opaque,fe=D.transmissive,Se=D.transparent;p.setupLightsView(Z),ee===!0&&de.setGlobalState(v.clippingPlanes,Z),$&&me.viewport(E.copy($)),Y.length>0&&_o(Y,q,Z),fe.length>0&&_o(fe,q,Z),Se.length>0&&_o(Se,q,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function eh(D,q,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new zi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?As:Bi,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const fe=p.state.transmissionRenderTarget[$.id],Se=$.viewport||E;fe.setSize(Se.z,Se.w);const De=v.getRenderTarget();v.setRenderTarget(fe),v.getClearColor(N),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),J&&Xe.render(Z);const Fe=v.toneMapping;v.toneMapping=Ni;const Ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ee===!0&&de.setGlobalState(v.clippingPlanes,$),_o(D,Z,$),F.updateMultisampleRenderTarget(fe),F.updateRenderTargetMipmap(fe),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let He=0,ut=q.length;He<ut;He++){const pt=q[He],kt=pt.object,Nt=pt.geometry,ft=pt.material,Ve=pt.group;if(ft.side===Ct&&kt.layers.test($.layers)){const Jt=ft.side;ft.side=en,ft.needsUpdate=!0,th(kt,Z,$,Nt,ft,Ve),ft.side=Jt,ft.needsUpdate=!0,Je=!0}}Je===!0&&(F.updateMultisampleRenderTarget(fe),F.updateRenderTargetMipmap(fe))}v.setRenderTarget(De),v.setClearColor(N,z),Ze!==void 0&&($.viewport=Ze),v.toneMapping=Fe}function _o(D,q,Z){const $=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,fe=D.length;Y<fe;Y++){const Se=D[Y],De=Se.object,Fe=Se.geometry,Ze=$===null?Se.material:$,Je=Se.group;De.layers.test(Z.layers)&&th(De,q,Z,Fe,Ze,Je)}}function th(D,q,Z,$,Y,fe){D.onBeforeRender(v,q,Z,$,Y,fe),D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Y.onBeforeRender(v,q,Z,$,D,fe),Y.transparent===!0&&Y.side===Ct&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,v.renderBufferDirect(Z,q,$,Y,D,fe),Y.side=gi,Y.needsUpdate=!0,v.renderBufferDirect(Z,q,$,Y,D,fe),Y.side=Ct):v.renderBufferDirect(Z,q,$,Y,D,fe),D.onAfterRender(v,q,Z,$,Y,fe)}function vo(D,q,Z){q.isScene!==!0&&(q=We);const $=Te.get(D),Y=p.state.lights,fe=p.state.shadowsArray,Se=Y.state.version,De=Be.getParameters(D,Y.state,fe,q,Z),Fe=Be.getProgramCacheKey(De);let Ze=$.programs;$.environment=D.isMeshStandardMaterial?q.environment:null,$.fog=q.fog,$.envMap=(D.isMeshStandardMaterial?K:P).get(D.envMap||$.environment),$.envMapRotation=$.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,Ze===void 0&&(D.addEventListener("dispose",et),Ze=new Map,$.programs=Ze);let Je=Ze.get(Fe);if(Je!==void 0){if($.currentProgram===Je&&$.lightsStateVersion===Se)return ih(D,De),Je}else De.uniforms=Be.getUniforms(D),D.onBeforeCompile(De,v),Je=Be.acquireProgram(De,Fe),Ze.set(Fe,Je),$.uniforms=De.uniforms;const He=$.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(He.clippingPlanes=de.uniform),ih(D,De),$.needsLights=yp(D),$.lightsStateVersion=Se,$.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.directionalShadowMap.value=Y.state.directionalShadowMap,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotShadowMap.value=Y.state.spotShadowMap,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMap.value=Y.state.pointShadowMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Je,$.uniformsList=null,Je}function nh(D){if(D.uniformsList===null){const q=D.currentProgram.getUniforms();D.uniformsList=ga.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function ih(D,q){const Z=Te.get(D);Z.outputColorSpace=q.outputColorSpace,Z.batching=q.batching,Z.batchingColor=q.batchingColor,Z.instancing=q.instancing,Z.instancingColor=q.instancingColor,Z.instancingMorph=q.instancingMorph,Z.skinning=q.skinning,Z.morphTargets=q.morphTargets,Z.morphNormals=q.morphNormals,Z.morphColors=q.morphColors,Z.morphTargetsCount=q.morphTargetsCount,Z.numClippingPlanes=q.numClippingPlanes,Z.numIntersection=q.numClipIntersection,Z.vertexAlphas=q.vertexAlphas,Z.vertexTangents=q.vertexTangents,Z.toneMapping=q.toneMapping}function _p(D,q,Z,$,Y){q.isScene!==!0&&(q=We),F.resetTextureUnits();const fe=q.fog,Se=$.isMeshStandardMaterial?q.environment:null,De=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:vn,Fe=($.isMeshStandardMaterial?K:P).get($.envMap||Se),Ze=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Je=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!Z.morphAttributes.position,ut=!!Z.morphAttributes.normal,pt=!!Z.morphAttributes.color;let kt=Ni;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(kt=v.toneMapping);const Nt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=Nt!==void 0?Nt.length:0,Ve=Te.get($),Jt=p.state.lights;if(ee===!0&&(oe===!0||D!==y)){const cn=D===y&&$.id===b;de.setState($,D,cn)}let mt=!1;$.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Jt.state.version||Ve.outputColorSpace!==De||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isBatchedMesh&&Ve.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ve.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==Fe||$.fog===!0&&Ve.fog!==fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==Ze||Ve.vertexTangents!==Je||Ve.morphTargets!==He||Ve.morphNormals!==ut||Ve.morphColors!==pt||Ve.toneMapping!==kt||Ve.morphTargetsCount!==ft)&&(mt=!0):(mt=!0,Ve.__version=$.version);let Xn=Ve.currentProgram;mt===!0&&(Xn=vo($,q,Y));let Rs=!1,bn=!1,Tr=!1;const Lt=Xn.getUniforms(),Ln=Ve.uniforms;if(me.useProgram(Xn.program)&&(Rs=!0,bn=!0,Tr=!0),$.id!==b&&(b=$.id,bn=!0),Rs||y!==D){me.buffers.depth.getReversed()?(Q.copy(D.projectionMatrix),R0(Q),C0(Q),Lt.setValue(O,"projectionMatrix",Q)):Lt.setValue(O,"projectionMatrix",D.projectionMatrix),Lt.setValue(O,"viewMatrix",D.matrixWorldInverse);const yn=Lt.map.cameraPosition;yn!==void 0&&yn.setValue(O,_e.setFromMatrixPosition(D.matrixWorld)),Ce.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,bn=!0,Tr=!0)}if(Y.isSkinnedMesh){Lt.setOptional(O,Y,"bindMatrix"),Lt.setOptional(O,Y,"bindMatrixInverse");const cn=Y.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Lt.setValue(O,"boneTexture",cn.boneTexture,F))}Y.isBatchedMesh&&(Lt.setOptional(O,Y,"batchingTexture"),Lt.setValue(O,"batchingTexture",Y._matricesTexture,F),Lt.setOptional(O,Y,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",Y._indirectTexture,F),Lt.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",Y._colorsTexture,F));const In=Z.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&je.update(Y,Z,Xn),(bn||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,Lt.setValue(O,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ln.envMap.value=Fe,Ln.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&q.environment!==null&&(Ln.envMapIntensity.value=q.environmentIntensity),bn&&(Lt.setValue(O,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&vp(Ln,Tr),fe&&$.fog===!0&&ye.refreshFogUniforms(Ln,fe),ye.refreshMaterialUniforms(Ln,$,U,V,p.state.transmissionRenderTarget[D.id]),ga.upload(O,nh(Ve),Ln,F)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ga.upload(O,nh(Ve),Ln,F),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(O,"center",Y.center),Lt.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Lt.setValue(O,"normalMatrix",Y.normalMatrix),Lt.setValue(O,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const cn=$.uniformsGroups;for(let yn=0,tc=cn.length;yn<tc;yn++){const cs=cn[yn];X.update(cs,Xn),X.bind(cs,Xn)}}return Xn}function vp(D,q){D.ambientLightColor.needsUpdate=q,D.lightProbe.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function yp(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(D,q,Z){Te.get(D.texture).__webglTexture=q,Te.get(D.depthTexture).__webglTexture=Z;const $=Te.get(D);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,q){const Z=Te.get(D);Z.__webglFramebuffer=q,Z.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,Z=0){w=D,T=q,A=Z;let $=!0,Y=null,fe=!1,Se=!1;if(D){const Fe=Te.get(D);if(Fe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(Fe.__webglFramebuffer===void 0)F.setupRenderTarget(D);else if(Fe.__hasExternalTextures)F.rebindTextures(D,Te.get(D.texture).__webglTexture,Te.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const He=D.depthTexture;if(Fe.__boundDepthTexture!==He){if(He!==null&&Te.has(He)&&(D.width!==He.image.width||D.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(D)}}const Ze=D.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Se=!0);const Je=Te.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Je[q])?Y=Je[q][Z]:Y=Je[q],fe=!0):D.samples>0&&F.useMultisampledRTT(D)===!1?Y=Te.get(D).__webglMultisampledFramebuffer:Array.isArray(Je)?Y=Je[Z]:Y=Je,E.copy(D.viewport),L.copy(D.scissor),C=D.scissorTest}else E.copy(j).multiplyScalar(U).floor(),L.copy(se).multiplyScalar(U).floor(),C=le;if(me.bindFramebuffer(O.FRAMEBUFFER,Y)&&$&&me.drawBuffers(D,Y),me.viewport(E),me.scissor(L),me.setScissorTest(C),fe){const Fe=Te.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,Z)}else if(Se){const Fe=Te.get(D.texture),Ze=q||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,Z||0,Ze)}b=-1},this.readRenderTargetPixels=function(D,q,Z,$,Y,fe,Se){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Se!==void 0&&(De=De[Se]),De){me.bindFramebuffer(O.FRAMEBUFFER,De);try{const Fe=D.texture,Ze=Fe.format,Je=Fe.type;if(!Ce.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-$&&Z>=0&&Z<=D.height-Y&&O.readPixels(q,Z,$,Y,nt.convert(Ze),nt.convert(Je),fe)}finally{const Fe=w!==null?Te.get(w).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(D,q,Z,$,Y,fe,Se){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Se!==void 0&&(De=De[Se]),De){const Fe=D.texture,Ze=Fe.format,Je=Fe.type;if(!Ce.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=D.width-$&&Z>=0&&Z<=D.height-Y){me.bindFramebuffer(O.FRAMEBUFFER,De);const He=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(q,Z,$,Y,nt.convert(Ze),nt.convert(Je),0);const ut=w!==null?Te.get(w).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,ut);const pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await A0(O,pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.deleteBuffer(He),O.deleteSync(pt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,q=null,Z=0){D.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,D=arguments[1]);const $=Math.pow(2,-Z),Y=Math.floor(D.image.width*$),fe=Math.floor(D.image.height*$),Se=q!==null?q.x:0,De=q!==null?q.y:0;F.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Se,De,Y,fe),me.unbindTexture()};const Mp=O.createFramebuffer(),Sp=O.createFramebuffer();this.copyTextureToTexture=function(D,q,Z=null,$=null,Y=0,fe=null){D.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,D=arguments[1],q=arguments[2],fe=arguments[3]||0,Z=null),fe===null&&(Y!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=Y,Y=0):fe=0);let Se,De,Fe,Ze,Je,He,ut,pt,kt;const Nt=D.isCompressedTexture?D.mipmaps[fe]:D.image;if(Z!==null)Se=Z.max.x-Z.min.x,De=Z.max.y-Z.min.y,Fe=Z.isBox3?Z.max.z-Z.min.z:1,Ze=Z.min.x,Je=Z.min.y,He=Z.isBox3?Z.min.z:0;else{const In=Math.pow(2,-Y);Se=Math.floor(Nt.width*In),De=Math.floor(Nt.height*In),D.isDataArrayTexture?Fe=Nt.depth:D.isData3DTexture?Fe=Math.floor(Nt.depth*In):Fe=1,Ze=0,Je=0,He=0}$!==null?(ut=$.x,pt=$.y,kt=$.z):(ut=0,pt=0,kt=0);const ft=nt.convert(q.format),Ve=nt.convert(q.type);let Jt;q.isData3DTexture?(F.setTexture3D(q,0),Jt=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(F.setTexture2DArray(q,0),Jt=O.TEXTURE_2D_ARRAY):(F.setTexture2D(q,0),Jt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);const mt=O.getParameter(O.UNPACK_ROW_LENGTH),Xn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Rs=O.getParameter(O.UNPACK_SKIP_PIXELS),bn=O.getParameter(O.UNPACK_SKIP_ROWS),Tr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Nt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),O.pixelStorei(O.UNPACK_SKIP_ROWS,Je),O.pixelStorei(O.UNPACK_SKIP_IMAGES,He);const Lt=D.isDataArrayTexture||D.isData3DTexture,Ln=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){const In=Te.get(D),cn=Te.get(q),yn=Te.get(In.__renderTarget),tc=Te.get(cn.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,yn.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,tc.__webglFramebuffer);for(let cs=0;cs<Fe;cs++)Lt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(D).__webglTexture,Y,He+cs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(q).__webglTexture,fe,kt+cs)),O.blitFramebuffer(Ze,Je,Se,De,ut,pt,Se,De,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||D.isRenderTargetTexture||Te.has(D)){const In=Te.get(D),cn=Te.get(q);me.bindFramebuffer(O.READ_FRAMEBUFFER,Mp),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Sp);for(let yn=0;yn<Fe;yn++)Lt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,In.__webglTexture,Y,He+yn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,In.__webglTexture,Y),Ln?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,fe,kt+yn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,fe),Y!==0?O.blitFramebuffer(Ze,Je,Se,De,ut,pt,Se,De,O.COLOR_BUFFER_BIT,O.NEAREST):Ln?O.copyTexSubImage3D(Jt,fe,ut,pt,kt+yn,Ze,Je,Se,De):O.copyTexSubImage2D(Jt,fe,ut,pt,Ze,Je,Se,De);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ln?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Jt,fe,ut,pt,kt,Se,De,Fe,ft,Ve,Nt.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Jt,fe,ut,pt,kt,Se,De,Fe,ft,Nt.data):O.texSubImage3D(Jt,fe,ut,pt,kt,Se,De,Fe,ft,Ve,Nt):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,fe,ut,pt,Se,De,ft,Ve,Nt.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,fe,ut,pt,Nt.width,Nt.height,ft,Nt.data):O.texSubImage2D(O.TEXTURE_2D,fe,ut,pt,Se,De,ft,Ve,Nt);O.pixelStorei(O.UNPACK_ROW_LENGTH,mt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Xn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Rs),O.pixelStorei(O.UNPACK_SKIP_ROWS,bn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Tr),fe===0&&q.generateMipmaps&&O.generateMipmap(Jt),me.unbindTexture()},this.copyTextureToTexture3D=function(D,q,Z=null,$=null,Y=0){return D.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,D=arguments[2],q=arguments[3],Y=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,q,Z,$,Y)},this.initRenderTarget=function(D){Te.get(D).__webglFramebuffer===void 0&&F.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?F.setTextureCube(D,0):D.isData3DTexture?F.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?F.setTexture2DArray(D,0):F.setTexture2D(D,0),me.unbindTexture()},this.resetState=function(){T=0,A=0,w=null,me.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class Bu extends os{constructor(){super();const e=new $t;e.deleteAttribute("uv");const t=new st({side:en}),n=new st,s=new Ya(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Pe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Pe(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Pe(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Pe(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Pe(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const u=new Pe(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new Pe(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const f=new Pe(e,Ks(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new Pe(e,Ks(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Pe(e,Ks(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const M=new Pe(e,Ks(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);const m=new Pe(e,Ks(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Pe(e,Ks(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ks(i){const e=new Ot;return e.color.setScalar(i),e}const Ie={K:.0088,MIN_GAP:150,GAP_SKIP:40,FLY_SPEED:60,FLY_HEIGHT:6,CAM_H:1.3,FOV:62,CHASE_BACK:12,CHASE_UP:3.6,CHASE_LOOK:14,CHASE_FOV:58,DRIVER_FOV:62,SIDE_OUT:10,SIDE_UP:3.4,SIDE_FOV:50,DEAD_ZONE:.1,STEER_EXPO:1.6,KEY_STEER_RAMP:5,TRIGGER_DEAD:.05,STEER_RATE:12,STEER_FADE_SPEED:60,DRIFT:.55,GRIP_BASE:.85,GRIP_PER_MU:.6,LOW_GRIP:.06,MASS_EFFECT:.35,BRAKE_DECEL:9,BRAKE_TURN_IN:.25,SLIDE_GAIN:.6,SLIDE_DAMP:1.5,SLIDE_SCRUB:.5,VERGE_DRAG:1.3,CLIFF_EDGE:1.42,LEAN:.012,DIVE:.01,HEADLIGHT:1100,LAMP_HEIGHT:.78,NOSE:.6,DUSK_LIGHT:.55,WHEEL_TURN:1.6,TORQUE_STEER:.06,TS_GRIP:.3,DRAG_STEER:.22,YAW_SELF:.8,WALL_DRAG:1.2,DIRT_DRAG:.15},Ra={DEAD_ZONE:[0,.3,.01],STEER_EXPO:[1,3,.05],KEY_STEER_RAMP:[1,20,.5],TRIGGER_DEAD:[0,.3,.01],STEER_RATE:[4,24,.5],STEER_FADE_SPEED:[15,200,5],DRIFT:[0,1.5,.05],GRIP_BASE:[.4,1.4,.01],GRIP_PER_MU:[0,1.5,.05],LOW_GRIP:[0,.3,.01],MASS_EFFECT:[0,1,.05],BRAKE_DECEL:[3,15,.5],BRAKE_TURN_IN:[0,1,.05],SLIDE_GAIN:[0,2,.05],SLIDE_DAMP:[.2,5,.1],SLIDE_SCRUB:[0,2,.05],VERGE_DRAG:[0,4,.1],TORQUE_STEER:[0,.2,.005],TS_GRIP:[0,1,.05],DRAG_STEER:[.05,.6,.01],YAW_SELF:[0,3,.05],WALL_DRAG:[0,4,.1],DIRT_DRAG:[0,1,.02],CLIFF_EDGE:[1.2,1.6,.01],LEAN:[0,.04,.001],WHEEL_TURN:[.5,4,.1],HEADLIGHT:[0,1500,10],DUSK_LIGHT:[0,1.5,.05],NOSE:[0,1,.05],DIVE:[0,.04,.001],CHASE_BACK:[5,20,.5],CHASE_UP:[1.5,8,.1],CHASE_FOV:[35,80,1],DRIVER_FOV:[45,90,1],SIDE_OUT:[4,20,.5],SIDE_UP:[.5,8,.1]},bt=6,$n=4.2;function jy(i,e=Ie.K){const t=i.length,n=new Float64Array(t),s=new Float64Array(t),r=new Float64Array(t),o=new Float64Array(t);let a=0,c=0,l=0;for(let u=0;u<t;u++){n[u]=a,r[u]=c,s[u]=i[u].y,o[u]=l;const h=i[u].curve*e,f=l+h/2;a+=Math.sin(f)*bt,c-=Math.cos(f)*bt,l+=h}return{n:t,x:n,y:s,z:r,h:o,T:i}}function mi(i,e,t=0,n={}){const s=Math.min(Math.max(Math.floor(e/bt),0),i.n-2),r=Math.min(Math.max(e/bt-s,0),1),o=i.h[s]+(i.h[s+1]-i.h[s])*r;return n.h=o,n.x=i.x[s]+(i.x[s+1]-i.x[s])*r+Math.cos(o)*t,n.z=i.z[s]+(i.z[s+1]-i.z[s])*r+Math.sin(o)*t,n.y=i.y[s]+(i.y[s+1]-i.y[s])*r,n}function xa(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new xt;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Rf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][f]);const g=Rf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Rf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Zt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){const M=u.getComponent(f,g);a.setComponent(f+h,g,M)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Cf(i,e){if(e===Qp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===kl||e===fd){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===kl)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const Rt={sunDir:[700,150,-400],sun:16754022,sunPower:4.2,skyFill:11776722,groundFill:8020044,fillPower:2.9,hazeWarm:14723972,hazeCool:10130352,hazeDist:1500,treeFull:105,forest:26e3,grassPerMetre:12,grassFar:80,shadowReach:85,shadowSize:2048},On=new I(...Rt.sunDir).normalize(),ts=$n*1.4,zu=12.5,qe=(i,e,t=0)=>{let n=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,607000170);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},jl=i=>i*i*(3-2*i),Cn=(i,e,t)=>i+(e-i)*t,Rn=(i,e=0,t=1)=>i<e?e:i>t?t:i,jn=(i,e,t)=>jl(Rn((t-i)/(e-i)));function ti(i,e,t=0,n=0){const s=Math.floor(i),r=Math.floor(e),o=jl(i-s),a=jl(e-r),c=l=>n?(l%n+n)%n:l;return Cn(Cn(qe(c(s),c(r),t),qe(c(s+1),c(r),t),o),Cn(qe(c(s),c(r+1),t),qe(c(s+1),c(r+1),t),o),a)}function er(i,e,t=4,n=0){let s=0,r=.5,o=0;for(let a=0;a<t;a++)s+=ti(i,e,n+a)*r,o+=r,i=i*2.03+17.1,e=e*2.03+9.7,r*=.5;return s/o}function Ca(i,e,t=4,n=0){let s=0,r=.5,o=0;for(let a=0;a<t;a++)s+=(1-Math.abs(ti(i,e,n+a)*2-1))**2*r,o+=r,i=i*2.07+31.7,e=e*2.07+11.3,r*=.5;return s/o}function Zy(i){const e=i.T,t=i.n;let n=1/0,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let y=0;y<t;y++)n=Math.min(n,i.y[y]),s=Math.min(s,i.x[y]),r=Math.max(r,i.x[y]),o=Math.min(o,i.z[y]),a=Math.max(a,i.z[y]);const c=n-78,l=[new Float32Array(t),new Float32Array(t)],u=[new Float32Array(t),new Float32Array(t)];for(const y of[0,1]){const E=y?1:-1,L=N=>N>=0&&N<t&&e[N].cliff===E,C=N=>L(N)||L(N-1);for(let N=0;N<t;N++){let z=0;for(;z<16&&!C(N-z)&&!C(N+z);)z++;l[y][N]=z?6.5+4*z:ts,u[y][N]=1-jn(0,14,z)}}const h=(y,E)=>{const L=Rn(Math.floor(E/bt),0,t-2),C=Rn(E/bt-L);return y[L]+(y[L+1]-y[L])*C},f=1500,d=50,g=s-f,M=o-f,m=Math.ceil((r-s+2*f)/d)+1,p=Math.ceil((a-o+2*f)/d)+1,x=[0,1,2].map(()=>new Float32Array(m*p));for(let y=0;y<p;y++)for(let E=0;E<m;E++){const L=g+E*d,C=M+y*d;let N=0,z=0,B=0,V=1e9;for(let k=0;k<t;k+=3){const G=L-i.x[k],j=C-i.z[k],se=G*G+j*j,le=1/((se+3e3)*(se+3e3)),H=G*Math.cos(i.h[k])+j*Math.sin(i.h[k]),ee=H/Math.sqrt(H*H+900);N+=le,z+=le*i.y[k],B+=le*ee*(u[0][k]-u[1][k]),se<V&&(V=se)}const U=y*m+E;x[0][U]=z/N,x[1][U]=B/N,x[2][U]=Math.sqrt(V)}const _=(y,E,L)=>{const C=Rn((E-g)/d,0,m-1.001),N=Rn((L-M)/d,0,p-1.001),z=Math.floor(C),B=Math.floor(N),V=C-z,U=N-B,k=x[y],G=B*m+z;return Cn(Cn(k[G],k[G+1],V),Cn(k[G+m],k[G+m+1],V),U)},v=(y,E)=>{const L=_(2,y,E),C=_(1,y,E),N=jn(240,1250,L);let z=_(0,y,E)+C*(C>0?52:74)+(er(y/210,E/210,3,3)-.47)*Cn(24,105,jn(60,500,L))+(Ca(y/820,E/820,5,9)-.28)*330*N;const B=c+(er(y/210,E/210,3,5)-.5)*14;return z>B+20?z:B+20*Math.exp((z-B-20)/20)},R=(y,E)=>{const L=Math.abs(E);if(L<=ts)return 0;const C=E>0?1:0,N=h(l[C],y),z=h(u[C],y),B=h(u[1-C],y)*(1-z),V=ti(y/150,C*7+3,21)*2-1,U=Rn(.35+.95*V+B*.9,-.75,1.35),k=L-zu;let G=0;if(k>0)if(U>0){const H=2*U+8*B*(.65+.7*ti(y/38,C,23));G=H*jn(0,1.4+H*.6,k)+U*.3*k}else G=U*.5*k*(k/(k+8));G*=1-z;const j=L-N;j>0&&N<58&&(G-=25*(1-Math.exp(-j/3))+.62*j);const se=jn(7,17,L),le=Rn(z*jn(0,3,j)+B*jn(0,2,k)*jn(26,12,k));return G+se*((er(y/11,E/11,3,31)-.5)*2.2+(er(y/3.1,E/3.1,2,33)-.5)*.7)+le*((Ca(y/9,G/7,3,35)-.4)*4.6+(ti(y/2.6,G/2.2,37)-.5)*1.5)},T=(y,E,L)=>{mi(i,y,E,L);const C=Math.abs(E);let N=L.y+R(y,E);return C>34&&(N=Cn(N,v(L.x,L.z),jn(34,74,C))),L.y=N,L},A=(y,E)=>{let L=0,C=1e12;for(let U=0;U<t;U++){const k=y-i.x[U],G=E-i.z[U],j=k*k+G*G;j<C&&(C=j,L=U)}const N=Math.cos(i.h[L]),z=Math.sin(i.h[L]),B=y-i.x[L],V=E-i.z[L];return{s:L*bt+Rn(B*z-V*N,-bt,bt),off:B*N+V*z,d:Math.sqrt(C)}},w={};return{L:i,n:t,floorY:c,box:[s,r,o,a],M:f,wild:v,beside:R,onRoad:T,nearest:A,height:(y,E)=>{const L=A(y,E);return L.d>74?v(y,E):T(Rn(L.s,0,(t-2)*bt),L.off,w).y},edge:l,near:u,lerpA:h}}const Pf=(i,e,t=!1)=>{const n=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let o=0;o<i;o++){const a=e(o,r),c=(r*i+o)*4;for(let l=0;l<4;l++)n[c+l]=Rn(a[l])*255}const s=new Ba(n,i,i);return s.wrapS=s.wrapT=Oi,s.magFilter=gn,s.minFilter=zn,s.generateMipmaps=!0,s.anisotropy=8,t&&(s.colorSpace=Ft),s.needsUpdate=!0,s};function $y(){const e=(o,a,c,l,u)=>{let h=0,f=.5,d=0;for(let g=0;g<l;g++)h+=ti(o/512*c,a/512*c,u+g,c)*f,d+=f,c*=2,f*=.55;return h/d},t=new Float32Array(262144),n=Pf(512,(o,a)=>{const c=e(o,a,4,5,41),l=e(o,a,16,5,51);t[a*512+o]=l*.75+qe(o,a,5)*.25;let u=0;for(const[h,f]of[[5,61],[9,71]]){const d=Math.abs(e(o,a,h,4,f)-.5);u=Math.max(u,1-d*42)}return[(c-.5)*1.7+.5,(l-.5)*1.7+.5,qe(o,a,9),u]}),s=(o,a)=>t[(a+512)%512*512+(o+512)%512],r=Pf(512,(o,a)=>[.5+(s(o-1,a)-s(o+1,a))*1.6,.5+(s(o,a-1)-s(o,a+1))*1.6,1,1]);return{noise:n,bump:r}}const Lf=(i,e,t)=>{const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Ha(n);return s.colorSpace=Ft,s.anisotropy=8,s},ku=(i,e,t,n)=>{const s=document.createElement("canvas");s.width=i,s.height=e;const r=s.getContext("2d");n(r,i,e);const o=r.getImageData(0,0,i,e).data,a=new Uint8Array(i*e*4),c=[t>>16,t>>8&255,t&255];for(let u=0;u<e;u++)for(let h=0;h<i;h++){const f=(u*i+h)*4,d=((e-1-u)*i+h)*4,g=o[f+3]/255;for(let M=0;M<3;M++)a[d+M]=Cn(c[M],o[f+M],g>.1?1:0);a[d+3]=o[f+3]}const l=new Ba(a,i,e);return l.colorSpace=Ft,l.magFilter=gn,l.minFilter=zn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l},Hr={uTime:{value:0},uSun:{value:On},uWarm:{value:new Ee(Rt.hazeWarm)},uCool:{value:new Ee(Rt.hazeCool)},uHaze:{value:Rt.hazeDist},uDay:{value:1},uFull:{value:Rt.treeFull},uEye:{value:new I}},Jy="float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }",If=`{ vec3 vd = vWp - uEye; float dd = length(vd); vd /= max(dd,.001); float sw = pow(max(dot(normalize(vd.xz+1e-5), normalize(uSun.xz)),0.),2.5);
  float low = exp(-max(vWp.y - uEye.y + 25., 0.)/170.); float f = 1. - exp(-pow(dd/uHaze, 1.25)*(.7 + .7*low)); gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(uCool, uWarm, sw)*uDay, f); }`;function ni(i,{pars:e="",vpars:t="",vert:n="",color:s="",normal:r="",rough:o="",end:a="",leaf:c=!1,far:l=!1}={}){return i.onBeforeCompile=u=>{Object.assign(u.uniforms,Hr,i.userData.u||{}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform float uTime; uniform vec3 uEye; uniform float uFull;
${t}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n}`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 q = vec4(transformed,1.);
#ifdef USE_INSTANCING
 q = instanceMatrix*q;
#endif
 vWp = (modelMatrix*q).xyz; }`);let h=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform vec3 uEye, uSun, uWarm, uCool; uniform float uHaze, uDay, uTime, uFull;
${Jy}
${e}`);c&&(h=h.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")),s&&(h=h.replace("#include <color_fragment>",`#include <color_fragment>
${s}`)),o&&(h=h.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${o}`)),r&&(h=h.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${r}`)),c&&(h=h.replace("#include <opaque_fragment>",`{ vec3 vd = normalize(vWp - uEye); outgoingLight += diffuseColor.rgb*vec3(1.,.72,.42)*uDay*.9*pow(max(dot(vd,uSun),0.),6.); }
#include <opaque_fragment>`)),u.fragmentShader=h.replace("#include <fog_fragment>",(l?If.replace("dd/uHaze","dd*.42/uHaze"):If)+a)},i.customProgramCacheKey=()=>{var u;return(u=i.userData).key||(u.key="w"+Math.random())},i}function Qy(i,e,t){const n=new st({roughness:1,envMap:t,envMapIntensity:.22});return n.userData.u={tN:{value:i.noise},tB:{value:i.bump},uGoal:{value:e}},ni(n,{vpars:"attribute vec4 aR; varying vec4 vR; varying vec3 vGn;",vert:"vR = aR; vGn = normal;",pars:`varying vec4 vR; varying vec3 vGn; uniform sampler2D tN, tB; uniform float uGoal; float gRoad, gRock;
      float band(float x, float c, float w){ float a = fwidth(x) + .008; return smoothstep(w + a, w - a, abs(x - c)) * min(1., w*2./a); }`,color:`{ vec2 p = vWp.xz; vec4 n1 = texture2D(tN, p/61.), n2 = texture2D(tN, p/9.7 + .31), n3 = texture2D(tN, p/2.3 + .7); float off = vR.x, a = abs(off), s = vR.y;
      float up = normalize(vGn).y, far = smoothstep(60., 420., length(vWp - uEye));
      // dry summer grass, greener in the hollows, bare earth on the steeper banks, granite where nothing can grow
      vec3 dry = mix(vec3(.27,.225,.115), vec3(.40,.345,.20), n2.r), olive = mix(vec3(.10,.125,.055), vec3(.17,.185,.085), n2.g);
      vec4 n0 = texture2D(tN, p/430.); vec3 grass = mix(dry, olive, smoothstep(.36,.70, mix(n1.r, n0.r, .35 + .5*far) + (n2.r - .5)*.35*(1. - far))); grass *= .72 + .56*n3.g;
      vec3 earth = mix(vec3(.20,.125,.075), vec3(.31,.215,.14), n2.g)*(.75 + .5*n3.r);
      vec2 rp = abs(vGn.x) > abs(vGn.z) ? vWp.zy : vWp.xy; vec4 r1 = texture2D(tN, rp*vec2(.03,.075)), r2 = texture2D(tN, rp*vec2(.13,.24) + .2);
      vec4 r3 = texture2D(tN, rp*vec2(.55,.8) + .4); vec3 rock = mix(vec3(.15,.14,.135), vec3(.46,.43,.40), smoothstep(.25,.75,r1.r*.5 + r2.g*.5)); rock = mix(rock, vec3(.34,.25,.18), smoothstep(.58,.8,r1.g)*.45)*(.55 + .75*r3.g);
      float bed = vWp.y*.62 + r1.r*3.4 + r2.r*.8, bl = abs(fract(bed) - .5)*2.; rock *= mix(mix(.42,.85,far), 1., smoothstep(.02,.26,bl))*mix(.82,1.12,fract(sin(floor(bed)*12.9898)*43758.5)); rock *= 1. - .5*smoothstep(.3,1.,r2.a); rock *= vec3(1.10,1.,.88); rock = mix(rock, vec3(.13,.15,.08), smoothstep(.62,.8,n1.g + r3.r*.2)*.5);
      gRock = smoothstep(.80, .62, up + (n2.r - .5)*.16); vec3 c = mix(grass, earth, smoothstep(.93, .80, up + (n2.g - .5)*.14)); c = mix(c, rock, gRock);
      c = mix(c, mix(vec3(.055,.070,.036), vec3(.12,.13,.065), n2.r*.6 + n1.g*.4), far*(1. - gRock)*(.35 + .5*smoothstep(.35,.7,n0.g*.6 + n1.r*.4)));     // far off, the ground is under trees
      // gravel shoulder, wandering edge, and the bare lip above a drop
      float ge = 6.9 + (n2.r - .5)*2.6 + (n3.r - .5)*1.; vec3 grav = mix(vec3(.25,.22,.18), vec3(.45,.41,.35), n3.g)*(.6 + .65*texture2D(tN, p*1.9).b);
      c = mix(c, grav, smoothstep(ge + .5, ge - .5, a)*(1. - gRock)*step(a, 60.));
      // the tarmac
      float wob = (n3.r - .5)*.34, te = 4.42 + wob; gRoad = smoothstep(te + .05, te - .05, a);
      if (gRoad > 0.) { vec4 q1 = texture2D(tN, vec2(off, s)/23.), q2 = texture2D(tN, vec2(off, s)/5.1), sp = texture2D(tN, vec2(off, s)*1.55); float lane = abs(a - 2.1);
        vec3 t = vec3(.165,.158,.150)*(.74 + .5*q1.r)*(.82 + .36*sp.b); t *= mix(1.16, .92, smoothstep(.95,.45, abs(lane - .74))); t *= 1. - .30*smoothstep(.42,.05,lane)*(.5 + .5*q2.r);
        float cell = floor(s/17.), hh = fract(sin(cell*91.7)*437.5), ps = fract(s/17.); float patch_ = step(hh, .3)*smoothstep(.0,.012,ps - .15)*smoothstep(.0,.012,.15 + hh*1.6 - ps + .12)*smoothstep(.02,-.02, abs(a - 2.2) - 1.55)*step(0., off*(fract(hh*57.) - .5)); t = mix(t, vec3(.085)*(.8 + .4*sp.b), patch_*.8);
        vec4 q3 = texture2D(tN, vec2(off*1.3, s)/11.); float crack = smoothstep(.72,1.,q3.a)*smoothstep(.58,.8,q1.g); t *= 1. - .28*crack; t = mix(t, grav*.8, smoothstep(.55, 0., te - a)*smoothstep(.45,.75,q2.r)*.7);
        float wear = smoothstep(.16,.42, q2.r*.6 + sp.g*.4); float bend = vR.z;
        t = mix(t, vec3(.74,.71,.62), band(off, 0., .055)*step(18., mod(s, 36.))*step(abs(bend), 1.4)*wear*.92); t = mix(t, vec3(.72,.47,.075), max(band(off, .17, .045), band(off, -.17, .045))*smoothstep(1.4, 1.7, abs(bend))*wear*.9);
        t = mix(t, vec3(.70,.68,.62), band(a, 4.02, .05)*wear*.85);
        float ln = max(band(s, 6.5, .16), band(s, uGoal, .3))*step(a, 4.02); float ck = abs(s - uGoal) < 2. ? 1. : 1.; t = mix(t, vec3(.78), ln*wear*ck);
        c = mix(c, t, gRoad); }
      diffuseColor.rgb = c; }`,rough:"roughnessFactor = mix(1., .62, gRoad);",normal:`{ vec3 b = texture2D(tB, vWp.xz/3.1).xyz - .5, b2 = texture2D(tB, vWp.xz/.83).xyz - .5; vec3 w = vec3(b.x, 0., b.y)*mix(1.5,.35,gRoad) + vec3(b2.x, 0., b2.y)*mix(.7,.55,gRoad); if (gRock > 0.) { vec3 r = texture2D(tB, (abs(vGn.x) > abs(vGn.z) ? vWp.zy : vWp.xy)*vec2(.09,.17)).xyz - .5; w += vec3(r.x, r.y*1.4, r.x)*3.2*gRock; }
      float nearK = smoothstep(260., 20., length(vWp - uEye)); normal = normalize(normal + (viewMatrix*vec4(w*nearK, 0.)).xyz); }`})}const Df=[0,2.1,4.2,4.9,ts,6.35,7.1,8,9.3,10.8,zu,12.9,13.4,14,14.7,15.5,16.5,17.7,19.2,21,23.2,26,31,37,44,53,63,76];function e1(i,e){const{L:t,n}=i,s=[...Df.slice(1).reverse().map(M=>-M),...Df],r=s.length,o=(n-1)*bt,a=Math.floor(o/2)+1,c=new Float32Array(a*r*3),l=new Float32Array(a*r*3),u=new Float32Array(a*r*4),h={};for(let M=0;M<a;M++){const m=Math.min(M*2,o-.001),p=Math.min(Math.floor(m/bt),n-1),x=i.edge.map(_=>i.lerpA(_,m));for(let _=0;_<r;_++){let v=s[_];const R=Math.abs(v),T=x[v>0?1:0],A=1-jn(14,30,T);R>4.9&&A>0&&(v=Math.sign(v)*Cn(R,R<=ts?4.9+(R-4.9)/(ts-4.9)*(T-4.9):T+(R-ts)*(76-T)/(76-ts),A)),i.onRoad(m,v,h);const w=M*r+_;c.set([h.x,h.y,h.z],w*3),u.set([v,m,t.T[p].curve,0],w*4)}}const f=(M,m,p)=>c[(Rn(M,0,a-1)*r+Rn(m,0,r-1))*3+p];for(let M=0;M<a;M++)for(let m=0;m<r;m++){const p=[0,1,2].map(w=>f(M,m+1,w)-f(M,m-1,w)),x=[0,1,2].map(w=>f(M+1,m,w)-f(M-1,m,w));let _=p[1]*x[2]-p[2]*x[1],v=p[2]*x[0]-p[0]*x[2],R=p[0]*x[1]-p[1]*x[0];const T=Math.hypot(_,v,R)||1,A=(v<0?-1:1)/T;l.set([_*A,v*A,R*A],(M*r+m)*3)}const d=new $e,g=60;for(let M=0;M<a-1;M+=g){const m=Math.min(a-1,M+g),p=new xt,x=[],_=(R,T)=>new Zt(R.slice(M*r*T,(m+1)*r*T),T);p.setAttribute("position",_(c,3)),p.setAttribute("normal",_(l,3)),p.setAttribute("aR",_(u,4));for(let R=0;R<m-M;R++)for(let T=0;T<r-1;T++){const A=R*r+T,w=A+1,b=A+r,y=b+1;x.push(A,w,b,w,y,b)}p.setIndex(x);const v=new Pe(p,e);v.castShadow=v.receiveShadow=!0,d.add(v)}return d}function t1(i,e){const{box:[t,n,s,r],M:o}=i,a=24,c=Math.ceil((n-t+2*o)/a)+1,l=Math.ceil((r-s+2*o)/a)+1,u=[],h=[],f=[];for(let M=0;M<l;M++)for(let m=0;m<c;m++){const p=t-o+m*a,x=s-o+M*a,_=i.nearest(p,x);let v=i.height(p,x);_.d<48&&(v-=9+(48-_.d)*.7),u.push(p,v,x),h.push(500,0,0,0)}for(let M=0;M<l-1;M++)for(let m=0;m<c-1;m++){const p=M*c+m;f.push(p,p+c,p+1,p+1,p+c,p+c+1)}const d=new xt;d.setAttribute("position",new Ke(u,3)),d.setAttribute("aR",new Ke(h,4)),d.setIndex(f),d.computeVertexNormals();const g=new Pe(d,e);return g.receiveShadow=!1,g}function n1(i){const e=new $e;for(const[t,n,s,r,o,a]of[[2050,2500,330,-40,3,5919824],[2450,2950,620,-20,8,6972004]]){const u=[],h=[],f=[],d=new Ee,g=new Ee(14275548),M=new Ee(a);for(let x=0;x<=26;x++)for(let _=0;_<=720;_++){const v=_/720*Math.PI*2,R=x/26,T=Cn(t,n,R),A=Math.cos(v)*T,w=Math.sin(v)*T,b=Math.max(0,(Math.cos(v)*On.x+Math.sin(v)*On.z)/Math.hypot(On.x,On.z)),y=Math.sin(Math.min(1,R*1.25)*Math.PI/2),E=(.28+Ca(A/640,w/640,7,o)*.8+Ca(A/170,w/170,4,o+4)*.22)*s*y*(1-.5*b**4);u.push(A,i.floorY+r+E,w),d.copy(M).lerp(g,o===8?jn(330,470,E+(ti(A/60,w/60,5)-.5)*120)*.8:0),f.push(d.r,d.g,d.b)}for(let x=0;x<26;x++)for(let _=0;_<720;_++){const v=x*721+_;h.push(v,v+1,v+720+1,v+1,v+720+2,v+720+1)}const m=new xt;m.setAttribute("position",new Ke(u,3)),m.setAttribute("color",new Ke(f,3)),m.setIndex(h),m.computeVertexNormals();const p=new Pe(m,ni(new di({vertexColors:!0,side:Ct}),{leaf:!0,far:!0}));p.frustumCulled=!1,e.add(p)}return e}const i1=()=>ku(256,256,3953200,(i,e,t)=>{let n=0;const s=()=>qe(n++,77,3),r=["#2d3d27","#3d5033","#4e6540","#61784f","#748a5f"];i.lineCap="round";const o=(a,c,l,u,h)=>{const f=a+Math.cos(l)*u,d=c+Math.sin(l)*u;i.strokeStyle="#3a2a1c",i.lineWidth=h,i.beginPath(),i.moveTo(a,c),i.lineTo(f,d),i.stroke();for(let g=0;g<u/1.5;g++){const M=.08+s()*.95,m=a+(f-a)*M,p=c+(d-c)*M,x=l+(s()<.5?-1:1)*(.5+s()*.7),_=9+s()*12;i.strokeStyle=r[Math.floor(s()*5)],i.lineWidth=1.5+s()*1.2,i.beginPath(),i.moveTo(m,p),i.lineTo(m+Math.cos(x)*_,p+Math.sin(x)*_),i.stroke()}};o(4,t/2,0,e-26,5);for(let a=0;a<13;a++){const c=.06+a/13*.84,l=4+(e-26)*c,u=(1-c*.72)*100;for(const h of[-1,1])o(l,t/2,h*(.75+s()*.3),u*(.8+s()*.3),3)}});function zc(i,e,t,n){const s=(m,p,x,_)=>{const v=new xt;return v.setAttribute("position",new Ke(m,3)),v.setAttribute("uv",new Ke(p,2)),v.setAttribute("normal",new Ke(x,3)),v.setAttribute("color",new Ke(_,3)),v},r=[],o=[],a=[],c=[];let l=0;const u=()=>qe(l++,i,91),h=new I,f=(m,p)=>{for(const x of[0,1,2,0,2,3]){r.push(...m[x]),o.push(...[[0,0],[1,0],[1,1],[0,1]][x]);const[_,v,R]=m[x];h.set(_,.55*t+v/e*.4*t,R).normalize(),a.push(h.x,h.y,h.z);const T=Math.hypot(_,R)/t,A=p*(.42+.75*Math.min(1,T*1.5));c.push(A,A,A)}},d=17;for(let m=0;m<d;m++){const p=m/(d-1),x=e*Cn(n,.955,p**.92),_=t*((1-p)**.85*.93+.07)*(.8+u()*.35),v=p>.8?4:6,R=u()*6.28;for(let T=0;T<v;T++){const A=R+T/v*6.283+(u()-.5)*.55,w=_*(.75+u()*.45),b=Cn(-.42,.35,p)+(u()-.5)*.22,y=Math.cos(A),E=Math.sin(A),L=Math.max(.32,w*.43),C=x+(u()-.5)*e*.03,N=y*w,z=E*w,B=C+b*w,V=.17*w,U=.8+u()*.35;f([[E*L,C-V*.3,-y*L],[N+E*L,B,z-y*L],[N-E*L,B,z+y*L],[-E*L,C-V*.3,y*L]],U),f([[0,C-L*.62,0],[N,B-L*.62,z],[N,B+L*.62,z],[0,C+L*.62,0]],U*.92)}}for(const m of[0,1.57]){const p=Math.cos(m)*.42,x=Math.sin(m)*.42;f([[-p,e*.86,-x],[0-p,e*1.03,-x],[p,e*1.03,x],[p,e*.86,x]].map(_=>_),1.1)}const g=s(r,o,a,c),M=new jt(.045,e*.021,e*.93,7,1).toNonIndexed();return M.translate(0,e*.465-.3,0),M.setAttribute("color",new Ke(new Array(M.attributes.position.count*3).fill(.8),3)),{cards:g,trunk:M,H:e,wide:t}}function s1(i,e,t,n){const s=e.wide*1.25,r=e.H*1.06,o=new zi(256,512,{type:As,samples:4,generateMipmaps:!0,minFilter:zn,anisotropy:4}),a=new os,c=new go(-s,s,r,0,.1,100);c.position.set(0,0,40),a.add(new Pe(e.cards,new Ot({map:t,vertexColors:!0,alphaTest:.4,side:Ct,toneMapped:!1})),new Pe(e.trunk,new Ot({color:n,vertexColors:!0,toneMapped:!1})));const l=new Ee,u=i.getClearAlpha();return i.getClearColor(l),i.setClearColor(new Ee(2898978),0),i.setRenderTarget(o),i.clear(),i.render(a,c),i.setRenderTarget(null),i.setClearColor(l,u),{tex:o.texture,rt:o,w:s,h:r}}function r1(i,e){const t=new $e,{L:n,box:[s,r,o,a]}=e,c=n.T,l=[],u={};(e.n-2)*bt;const h=(k,G)=>Math.abs(e.beside(k,G+1.5*Math.sign(G))-e.beside(k,G-1.5*Math.sign(G)))/3,f=(k,G,j,se=1)=>{const le=G>0?1:0,H=e.lerpA(e.edge[le],k);Math.abs(G)>H-2&&Math.abs(G)<H+13||h(k,G)>1.15||(e.onRoad(k,G,u),l.push([u.x,u.y-.25,u.z,se*(.62+qe(j,3,1)*.75),qe(j,5,1)*6.283,qe(j,7,1),Math.floor(qe(j,9,1)*3)]))};for(let k=0;k<e.n-1;k++){c[k].tree&&f(k*bt,Math.sign(c[k].tree)*Math.max(14,Math.abs(c[k].tree)*$n+3),k,.85);for(const G of[-1,1])for(let j=0;j<3;j++){const se=k*7+j*31+G*5e3,le=(k+qe(se,1,2))*bt,H=15+qe(se,2,2)**1.25*58;e.onRoad(le,H*G,u),er(u.x/55,u.z/55,3,71)+(H-30)/260>.47&&f(le,H*G,se+9e4)}}for(let k=0;k<Rt.forest*2.4&&l.length<Rt.forest;k++){const G=s-720+qe(k,1,4)*(r-s+1440),j=o-720+qe(k,2,4)*(a-o+1440),se=e.nearest(G,j);if(se.d<74||se.d>700||er(G/120,j/120,3,73)<.47)continue;const le=e.wild(G,j);Math.hypot(e.wild(G+5,j)-le,e.wild(G,j+5)-le)/5>.95||l.push([G,le-.6,j,.7+qe(k,3,4)*.8,0,qe(k,7,4),k%3])}const d=i1(),g=5980721,M=[zc(1,11.5,2.9,.13),zc(2,14.5,3,.2),zc(3,9,2.7,.08)],m=new Ee,p=k=>m.setHSL(.19+k*.07,.1,.52+k*.24).multiplyScalar(1.12),x="{ float ph = instanceMatrix[3].x*.31 + instanceMatrix[3].z*.17; float k = position.y*position.y*.00045; transformed.x += k*sin(uTime*1.1 + ph); transformed.z += k*cos(uTime*.9 + ph); transformed.y += .02*sin(uTime*2.3 + ph + position.x*2.)*length(position.xz); }",_=[],v=420,R="{ float d = distance(vWp.xz, uEye.xz); if (ign(gl_FragCoord.xy) < smoothstep(uFull - 14., uFull, d)) discard; }",T=ni(new di({map:d,vertexColors:!0,alphaTest:.42,side:Ct}),{vert:x,color:R,leaf:!0}),A=ni(new di({color:g,vertexColors:!0}),{vert:x,color:R}),w=new Lu({depthPacking:pu,map:d,alphaTest:.42,side:Ct});for(const k of M){const G=new Fi(k.cards,T,v),j=new Fi(k.trunk,A,v);for(const se of[G,j])se.count=0,se.frustumCulled=!1,se.castShadow=se.receiveShadow=!0,se.setColorAt(0,m.set(1,1,1)),t.add(se);G.customDepthMaterial=w,_.push([G,j])}const b=new Oe,y=new oi,E=new I(0,1,0),L=new I,C=new I,N=[];M.forEach((k,G)=>{const j=s1(i,k,d,g);N.push(j.rt);const se=l.filter(oe=>oe[6]===G),le=new ht(2*j.w,j.h);le.translate(0,j.h/2,0);const H=ni(new di({map:j.tex,alphaTest:.38,side:Ct}),{leaf:!0,vert:"{ vec3 o = instanceMatrix[3].xyz; vec2 d = normalize(uEye.xz - o.xz); vec3 rt = vec3(d.y, 0., -d.x); transformed = rt*position.x + vec3(0., position.y, 0.); float u = uv.x*2. - 1.; vec3 nn = normalize(rt*u*1.3 + vec3(d.x, 0., d.y)*.8 + vec3(0., .75, 0.)); vNormal = normalMatrix*nn; }",color:"{ float d = distance(vWp.xz, uEye.xz); if (ign(gl_FragCoord.xy) >= smoothstep(uFull - 14., uFull, d)) discard; diffuseColor.rgb *= .95; }"}),ee=new Fi(le,H,se.length);ee.frustumCulled=!1,se.forEach((oe,Q)=>{ee.setMatrixAt(Q,b.compose(L.set(oe[0],oe[1],oe[2]),y.identity(),C.setScalar(oe[3]))),ee.setColorAt(Q,p(oe[5]))}),t.add(ee)});const z=new Map,B=(k,G)=>Math.floor(k/40)+","+Math.floor(G/40);l.forEach(k=>{const G=B(k[0],k[2]);(z.get(G)||z.set(G,[]).get(G)).push(k)});let V=1e9,U=1e9;return t.userData.trees=l,t.userData.update=k=>{if(Math.hypot(k.x-V,k.z-U)<5)return;V=k.x,U=k.z;const G=[0,0,0],j=Rt.treeFull+6;for(let se=-3;se<=3;se++)for(let le=-3;le<=3;le++)for(const H of z.get(Math.floor(k.x/40)+se+","+(Math.floor(k.z/40)+le))||[]){if(Math.hypot(H[0]-k.x,H[2]-k.z)>j)continue;const ee=H[6],oe=G[ee];if(!(oe>=v)){G[ee]++,b.compose(L.set(H[0],H[1],H[2]),y.setFromAxisAngle(E,H[4]),C.setScalar(H[3])),p(H[5]);for(const Q of _[ee])Q.setMatrixAt(oe,b),Q.setColorAt(oe,m)}}_.forEach((se,le)=>se.forEach(H=>{H.count=G[le],H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0}))},t.userData.free=()=>N.forEach(k=>k.dispose()),t}const o1=()=>ku(256,128,9930583,(i,e,t)=>{let n=0;const s=()=>qe(n++,13,7),r=["#7d7048","#978757","#b3a26d","#cbbc8a","#858256","#6c7147"];i.lineCap="round";for(let o=0;o<150;o++){const a=e*(.08+.84*s()),c=t*(.35+.6*s())*(1-Math.abs(a/e-.5)*.9),l=(s()-.5)*46;i.strokeStyle=r[Math.floor(s()*6)],i.lineWidth=1.4+s()*1.8,i.beginPath(),i.moveTo(a,t),i.quadraticCurveTo(a+l*.2,t-c*.6,a+l,t-c),i.stroke()}}),a1=()=>ku(256,256,4869930,(i,e,t)=>{let n=0;const s=()=>qe(n++,17,7),r=["#2f3a1c","#414c26","#566032","#6d7240","#7f7d4c"];for(let o=0;o<1500;o++){const a=Math.PI*s(),c=Math.sqrt(s()),l=e/2+Math.cos(a)*c*e*.46,u=t-Math.sin(a)*c*t*.86;i.fillStyle=r[Math.min(4,Math.floor((1-u/t)*3+s()*2.4))],i.beginPath(),i.ellipse(l,u,3+s()*4,2+s()*2.4,s()*3,0,6.3),i.fill()}});function c1(i){const e=new $e,t=i.n-2,n=(T,A,w)=>{const b=[];for(let L=0;L<w;L++){const C=new ht(T,A);C.translate(0,A/2,0),C.rotateY(L/w*Math.PI),b.push(C)}const y=xa(b),E=y.attributes.normal;for(let L=0;L<E.count;L++)E.setXYZ(L,0,1,0);return y},s="{ float ph = instanceMatrix[3].x*.7 + instanceMatrix[3].z*.5; transformed.x += position.y*position.y*.16*sin(uTime*2.1 + ph); }",r="{ if (ign(gl_FragCoord.xy) < smoothstep(uR*.72, uR, distance(vWp.xz, uEye.xz))) discard; }",o=(T,A,w,b,y)=>{const E=new di({map:A,alphaTest:.36,side:Ct});E.userData.u={uR:{value:b}},ni(E,{vert:s,pars:"uniform float uR;",color:r,leaf:!0});const L=new Fi(T,E,w);return L.count=0,L.frustumCulled=!1,L.receiveShadow=!0,L.castShadow=y,L.setColorAt(0,new Ee(1,1,1)),y&&(L.customDepthMaterial=new Lu({depthPacking:pu,map:A,alphaTest:.36,side:Ct})),e.add(L),L},a=o(n(.95,.4,3),o1(),16e3,Rt.grassFar,!1),c=o(n(2.1,1.45,3),a1(),900,130,!0),l=Math.round(Rt.grassPerMetre*bt),u={},h=[];for(let T=0;T<t;T++){const A=[],w=[];for(const b of[-1,1]){const y=b>0?1:0;for(let E=0;E<l;E++){const L=T*300+E*2+y,C=(T+qe(L,1,6))*bt,N=5.6+qe(L,2,6)**1.7*26,z=i.lerpA(i.edge[y],C);N>z-.15||N<7.4&&qe(L,4,6)>.28||N>11&&Math.abs(i.beside(C,(N+.8)*b)-i.beside(C,(N-.8)*b))>1||(i.onRoad(C,N*b,u),!(ti(u.x/5,u.z/5,81)+qe(L,8,6)*.5<.5)&&A.push([u.x,u.y-.04,u.z,.55+qe(L,5,6)*.75,qe(L,6,6)*3.14,ti(u.x/24,u.z/24,83)]))}for(let E=0;E<4;E++){const L=T*40+E*2+y+7e5,C=(T+qe(L,1,6))*bt,N=12.5+qe(L,2,6)*42,z=i.lerpA(i.edge[y],C);N>z-1&&N<z+10||qe(L,3,6)>.62||Math.abs(i.beside(C,(N+1)*b)-i.beside(C,(N-1)*b))>1.6||(i.onRoad(C,N*b,u),w.push([u.x,u.y-.12,u.z,.45+qe(L,5,6)*.8,qe(L,6,6)*3.14,qe(L,7,6)]))}}h.push([A,w])}const f=new Oe,d=new I,g=new oi,M=new I(0,1,0),m=new I,p=new Ee;let x=-99;e.userData.update=(T,A)=>{const w=Math.round(A/bt);if(!(Math.abs(w-x)<1)){x=w;for(const[b,y,E]of[[a,0,Rt.grassFar],[c,1,130]]){let L=0;const C=Math.ceil(E/bt);for(let N=0;N<=C;N++)for(const z of N?[w+N,w-N]:[w])if(!(z<0||z>=t||z<w-6))for(const B of h[z][y]){if(L>=b.instanceMatrix.count)break;b.setMatrixAt(L,f.compose(d.set(B[0],B[1],B[2]),g.setFromAxisAngle(M,B[4]),m.setScalar(B[3]))),y?p.setHSL(.17+B[5]*.06,.15,.62+B[5]*.25):p.setRGB(.92-B[5]*.38,.86-B[5]*.24,.8-B[5]*.32),b.setColorAt(L++,p)}b.count=L,b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0}}};const _=T=>{const A=new Wa(1,3),w=A.attributes.position;for(let b=0;b<w.count;b++){d.fromBufferAttribute(w,b);const y=.72+.5*ti(d.x*1.3+T*9,d.y*1.3+d.z*1.7,85)+.16*ti(d.x*4+T,d.z*4+d.y*3,86);d.multiplyScalar(y),d.y*=.72,w.setXYZ(b,d.x,d.y,d.z)}return A.computeVertexNormals(),A},v=ni(new di({color:9273976}),{}),R=[[],[]];for(let T=0;T<t;T++)for(const A of[-1,1]){const w=A>0?1:0,b=i.near[1-w][T],y=T*2+w;for(let E=0;E<2;E++){if(qe(y,E,8)>.1+b*.35)continue;const L=(T+qe(y,E+2,8))*bt,C=zu+.4+qe(y,E+4,8)**2*30,N=i.lerpA(i.edge[w],L);if(C>N-2||Math.abs(i.beside(L,(C+1)*A)-i.beside(L,(C-1)*A))>1.3)continue;i.onRoad(L,C*A,u);const z=.3+qe(y,E+6,8)**3*1.7;R[y%2].push(f.compose(d.set(u.x,u.y+z*.12,u.z),g.setFromAxisAngle(M,qe(y,E+8,8)*6.28),m.set(z,z*(.7+qe(y,E,9)*.5),z)).clone())}}return R.forEach((T,A)=>{const w=new Fi(_(A+1),v,T.length);T.forEach((b,y)=>{w.setMatrixAt(y,b),w.setColorAt(y,p.setScalar(.75+qe(y,A,10)*.45))}),w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,e.add(w)}),e}const Zl=(i,e)=>{const t=new Ee(e),n=i.index?i.toNonIndexed():i,s=n.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r.set([t.r,t.g,t.b],o*3);return n.setAttribute("color",new Zt(r,3)),n.deleteAttribute("uv"),n},Yi=(i,e,t,n,s,r,o)=>Zl(new $t(i,e,t).translate(n,s,r),o);function l1(i){const e=new $e,{L:t,n}=i,s=t.T,r={},o=new Oe,a=new I,c=new oi,l=new I(0,1,0),u=new I(1,1,1),h=ni(new di({vertexColors:!0}),{}),f=(U,k)=>{const G=new Fi(U,h,k.length);return k.forEach((j,se)=>G.setMatrixAt(se,o.compose(a.set(j[0],j[1],j[2]),c.setFromAxisAngle(l,j[3]),u))),G.castShadow=G.receiveShadow=!0,G.frustumCulled=!1,e.add(G),G},d=(U,k)=>(i.onRoad(U,k,r),[r.x,r.y,r.z,-r.h]),g=[];for(let U=0;U<n-1;U++)if(s[U].cliff)for(const k of[0,.5])(U*2+k*2)%3===0&&g.push(d((U+k)*bt,s[U].cliff*(ts-.32)));f(xa([Yi(.2,1.1,.2,0,.42,0,14275782),Yi(.21,.14,.21,0,.93,0,2236446),Yi(.09,.11,.23,0,.72,0,12589586)]),g);const M=[],m=[];let p=null;for(let U=20;U<(n-3)*bt;U+=46){const k=Math.floor(U/bt),G=i.edge[0][k],j=i.edge[1][k],se=p&&(p.sd>0?j:G)>24?p.sd:j>G?1:-1;if((se>0?j:G)<16){p=null;continue}const le=d(U,se*12.2),H=le[3];M.push(le);const ee=[-.95,-.45,.45,.95].map(oe=>new I(le[0]+Math.cos(H)*oe,le[1]+8.32,le[2]-Math.sin(H)*oe));if(p)for(let oe=0;oe<4;oe++)for(let Q=0;Q<10;Q++)for(const ge of[Q/10,(Q+1)/10])a.lerpVectors(p.tops[oe],ee[oe],ge),m.push(a.x,a.y-3*ge*(1-ge),a.z);p={sd:se,tops:ee}}f(xa([Zl(new jt(.11,.17,9.4,8).translate(0,4,0),4863526),Yi(2.3,.13,.11,0,8.05,0,4863526),...[-.95,-.45,.45,.95].map(U=>Zl(new jt(.035,.05,.2,6).translate(U,8.21,0),8364172))]),M);const x=new xt;x.setAttribute("position",new Ke(m,3)),e.add(new Ad(x,ni(new za({color:1512730}),{})));const _=U=>Lf(256,256,(k,G)=>{k.translate(G/2,G/2),k.rotate(Math.PI/4),k.fillStyle="#e0a81c",k.fillRect(-88,-88,176,176),k.strokeStyle="#17130c",k.lineWidth=6,k.strokeRect(-79,-79,158,158),k.rotate(-Math.PI/4),k.scale(U,1),k.lineWidth=17,k.beginPath(),k.moveTo(-22,66),k.lineTo(-22,14),k.quadraticCurveTo(-20,-20,14,-34),k.stroke(),k.fillStyle="#17130c",k.beginPath(),k.moveTo(48,-48),k.lineTo(4,-62),k.lineTo(20,-8),k.fill()}),v=[-1,1].map(U=>ni(new di({map:_(U),transparent:!1,alphaTest:.5}),{})),R=new di({color:7170662}),T=new ht(1.35,1.35),A=new ht(.93,.93).rotateZ(Math.PI/4).rotateY(Math.PI),w=[];for(let U=12;U<n;U++)if(Math.abs(s[U].curve)>=1.6&&Math.abs(s[U-1].curve)<1.6){let k=0;for(let H=U;H<Math.min(n,U+45);H++)k=Math.max(k,Math.abs(s[H].curve));if(k<2.4)continue;const G=(U-9)*bt,j=d(G,Math.min(6.5,i.lerpA(i.edge[1],G)-.35));w.push(j);const se=new Pe(T,v[s[U].curve>0?1:0]),le=new Pe(A,R);for(const H of[se,le])H.position.set(j[0],j[1]+2.15,j[2]),H.rotation.y=j[3],H.castShadow=!0,e.add(H);se.translateZ(.045),le.translateZ(-.045)}f(Yi(.09,2.9,.06,0,1.2,0,5722186),w);const b=(U,k,G,j,se)=>Lf(1024,512,(le,H,ee)=>{le.fillStyle=G,le.fillRect(0,0,H,ee),le.fillStyle=se,le.fillRect(0,ee*.72,H,ee*.28),le.textAlign="center",le.fillStyle=j,le.font="900 italic 150px 'Libre Franklin', Arial",le.fillText(U,H/2,ee*.42,H*.9),le.font="800 62px 'Libre Franklin', Arial",le.fillText(k[0],H/2,ee*.62,H*.86),le.fillStyle=G,le.font="800 70px 'Libre Franklin', Arial",le.fillText(k[1],H/2,ee*.905,H*.9),le.globalAlpha=.13;for(let oe=0;oe<420;oe++)le.fillStyle=oe%2?"#d9cdb4":"#2a2018",le.fillRect(qe(oe,1,12)*H,qe(oe,2,12)*ee,2+qe(oe,3,12)*26,2+qe(oe,4,12)*4);le.globalAlpha=.3,le.fillStyle="#1b140e";for(let oe=1;oe<8;oe++)le.fillRect(0,oe*ee/8,H,2)}),y=[["STARLITE",["DRIVE-IN  ·  CAR-HOP SERVICE","ROUTE 9, GILMORE FLATS"],"#1f2a55","#f3e6c4","#d2452e"],["HOLLISTER",["SPEED & CUSTOM","PARTS BY PHONE"],"#f0e2c0","#a82a1e","#23407a"]];let E=0;for(let U=24;U<n-60&&E<2;U++)if(!(E&&U<330))for(const k of[1,-1]){const G=k>0?1:0;if(i.edge[G][U]<50||Math.abs(s[U].curve)>1||Math.abs(i.beside(U*bt,k*19))>4.5)continue;const j=d(U*bt,k*19.5),se=new $e;se.position.set(j[0],j[1]-.3,j[2]),se.rotation.y=j[3]-k*.3;const le=new Pe(new ht(8.6,4.3).translate(0,4.6,.16),ni(new di({map:b(...y[E])}),{})),H=new Pe(xa([Yi(9,4.7,.2,0,4.6,0,4930607),...[-3.4,0,3.4].map(ee=>Yi(.26,5.4,.26,ee,1.6,-.2,4141094)),Yi(8.8,.5,.7,0,2.05,.35,5522223)]),h);le.receiveShadow=H.castShadow=!0,se.add(le,H),e.add(se),E++;break}const{box:[L,C,N,z]}=i,B=[];for(let U=0;U<7;U++){let k=null;for(let G=0;G<40;G++){const j=L-700+qe(U*50+G,1,14)*(C-L+1400),se=N-700+qe(U*50+G,2,14)*(z-N+1400),le=i.wild(j,se);i.nearest(j,se).d>180&&(!k||le<k[1])&&(k=[j,le,se])}if(k)for(let G=0;G<80;G++){const j=95*Math.sqrt(qe(U*100+G,5,14)),se=qe(U*100+G,6,14)*6.283,le=k[0]+Math.cos(se)*j,H=k[2]+Math.sin(se)*j;B.push(le,i.wild(le,H)+3,H)}}const V=new xt;return V.setAttribute("position",new Ke(B,3)),e.add(new Ga(V,new po({color:16762995,size:2.4,sizeAttenuation:!1,fog:!1}))),e}function u1(i){const e=new zi(2048,1024,{type:As});e.texture.mapping=Ma,e.texture.wrapS=Oi;const t=l=>{const u=new Ee(l);return`vec3(${u.r.toFixed(4)},${u.g.toFixed(4)},${u.b.toFixed(4)})`},n=new Pe(new ht(2,2),new ri({depthTest:!1,uniforms:{uSun:{value:On}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv; uniform vec3 uSun;
    float h(vec3 p){ p = fract(p*.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }
    float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3. - 2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
    float fb(vec3 p){ float s = 0., a = .5; for (int i = 0; i < 6; i++){ s += n(p)*a; p = p*2.03 + 7.3; a *= .5; } return s; }
    void main(){ float ph = (vUv.x - .5)*6.2831853, th = (vUv.y - .5)*3.14159265; vec3 d = vec3(cos(th)*cos(ph), sin(th), cos(th)*sin(ph)); vec2 sh = normalize(uSun.xz); float e = d.y, az = dot(normalize(d.xz + 1e-6), sh), w = max(az, 0.), sd = max(dot(d, uSun), 0.);
      vec3 hor = mix(${t(11112366)}, ${t(16098396)}, pow(w, 1.6)), low = mix(${t(12159644)}, ${t(15370842)}, pow(w, 1.3)), mid = mix(${t(6645916)}, ${t(9401497)}, w), top = ${t(2899058)};
      float u = max(e, 0.); vec3 c = mix(hor, low, smoothstep(0., .10, u)); c = mix(c, mid, smoothstep(.07, .30, u)); c = mix(c, top, smoothstep(.25, .85, u));
      c += ${t(16756832)}*(pow(sd, 6.)*.30 + pow(sd, 60.)*.55);
      if (e > 0.) { vec2 p = d.xz/(e + .16); vec3 q = vec3(p.x*.95, 0., p.y*2.1); q.xz = mat2(.86,.5,-.5,.86)*q.xz; float f = fb(q*1.15 + 3.), g = fb(q*1.15 + 3. + vec3(uSun.x, 0., uSun.z)*.22), a = smoothstep(.47, .72, f)*smoothstep(.015, .11, e)*(1. - .55*smoothstep(.5, 1., e)); float lit = clamp((f - g)*5. + .42, 0., 1.);
        vec3 dark = mix(${t(7169424)}, ${t(10119800)}, w), bright = mix(${t(15311008)}, ${t(16758903)}, w)*mix(1., 1.45, pow(w, 3.)); c = mix(c, mix(dark, bright, lit), a*.82);
        float st = smoothstep(.55, .75, fb(vec3(az*3., e*34., sign(d.x*sh.y - d.z*sh.x)*acos(clamp(az,-1.,1.))*2.2)))*smoothstep(.02,.05,e)*smoothstep(.22,.09,e); c = mix(c, mix(dark, bright, .75), st*.6); }
      c += ${t(16760944)}*(pow(sd, 24.)*.35 + pow(sd, 260.)*.9 + pow(sd, 2200.)*2.2) + vec3(1.,.86,.55)*smoothstep(.99978, .99986, sd)*9.; if (e < 0.) c = mix(hor*.75, ${t(3814191)}, smoothstep(0., -.12, e)); gl_FragColor = vec4(c, 1.); }`})),s=new os;s.add(n);const r=new go(-1,1,1,-1,0,1);n.frustumCulled=!1;const o=i.toneMapping;i.toneMapping=Ni,i.setRenderTarget(e),i.render(s,r),i.setRenderTarget(null),i.toneMapping=o;const a=new _r(i),c=a.fromEquirectangular(e.texture).texture;return a.dispose(),{rt:e,env:c}}function h1(i,e){const{rt:t,env:n}=u1(i),s=$y();e.environment=n,e.environmentIntensity=1.15,e.background=null,i.shadowMap.type=Ua,i.shadowMap.enabled=!0,e.fog=new fo(new Ee(Rt.hazeCool).lerp(new Ee(Rt.hazeWarm),.3),350,2600);const r=new qa(Rt.skyFill,Rt.groundFill,Rt.fillPower),o=new rs(Rt.sun,Rt.sunPower);o.castShadow=!0,o.shadow.mapSize.setScalar(Rt.shadowSize);const a=Rt.shadowReach;Object.assign(o.shadow.camera,{left:-a,right:a,top:a*.62,bottom:-a*.62,near:10,far:620}),o.shadow.bias=-6e-4,o.shadow.normalBias=.12,e.add(r,o,o.target);const c=new Pe(new ki(3300,48,32),new ri({side:en,depthWrite:!1,depthTest:!1,uniforms:{t:{value:t.texture},k:Hr.uDay},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform float k; void main(){ vec3 n = normalize(d); vec2 uv = vec2(atan(n.z, n.x)*.15915494 + .5, asin(clamp(n.y,-1.,1.))*.31830989 + .5); gl_FragColor = vec4(textureLod(t, uv, 0.).rgb*k, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));c.renderOrder=-10,c.frustumCulled=!1,e.add(c);const l=[];for(let x=0;x<260;x++){const _=qe(x,31,1)*6.283,v=.55+qe(x,33,1)**.7*.95;l.push(Math.cos(_)*Math.cos(v)*3e3,Math.sin(v)*3e3,Math.sin(_)*Math.cos(v)*3e3)}const u=new xt;u.setAttribute("position",new Ke(l,3));const h=new Ga(u,new po({color:16777215,size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1}));h.frustumCulled=!1,c.add(h);let f=null;const d=new I,g=performance.now(),M=new I,m=new I,p={sun:o,hemi:r,dome:c,stats:{},build(x){const _=performance.now(),v=Zy(x),R=Qy(s,(x.n-40)*bt,n),T=e1(v,R),A=t1(v,R),w=n1(v),b=r1(i,v),y=c1(v),E=l1(v),L=new $e;return L.add(T,A,b,y,E),L.userData={floorY:v.floorY,box:v.box},p.land=v,p.line=x,f={ranges:w,forest:b,scrub:y},p.stats={ms:Math.round(performance.now()-_),trees:b.userData.trees.length},L.userData.dispose=()=>{b.userData.free(),L.traverse(C=>{C.geometry&&C.geometry.dispose()})},w.userData.dispose=()=>w.traverse(C=>{C.geometry&&C.geometry.dispose()}),{road:L,ridges:w}},frame(x,_,v){const R=v/.55;if(Hr.uDay.value=Math.min(1.25,.25+.75*R),r.intensity=Rt.fillPower*R,o.intensity=Rt.sunPower*R,e.environmentIntensity=1.15*R,h.material.opacity=Rn(1.15-R*.75),Hr.uTime.value=(performance.now()-g)/1e3,Hr.uEye.value.copy(x.position),c.position.copy(x.position),!f)return;f.ranges.position.set(x.position.x,0,x.position.z),f.forest.userData.update(x.position),f.scrub.userData.update(x.position,_),x.getWorldDirection(d),d.y=0,d.normalize().multiplyScalar(Rt.shadowReach*.72).add(x.position);const T=Rt.shadowReach*2/Rt.shadowSize;M.set(On.z,0,-On.x).normalize(),m.crossVectors(On,M).normalize();const A=Math.round(d.dot(M)/T)*T,w=Math.round(d.dot(m)/T)*T,b=d.dot(On);d.set(0,0,0).addScaledVector(M,A).addScaledVector(m,w).addScaledVector(On,b),o.target.position.copy(d),o.position.copy(d).addScaledVector(On,320)}};return p}class f1 extends Er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new x1(t)}),this.register(function(t){return new _1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new L1(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=jr.extractUrlBase(e);o=jr.resolveURL(l,this.path)}else o=jr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Gd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Yd){try{o[ot.KHR_BINARY_GLTF]=new I1(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new X1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:o[h]=new m1;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[h]=new D1(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[h]=new N1;break;case ot.KHR_MESH_QUANTIZATION:o[h]=new U1;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function d1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class p1{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ee(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],vn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ya(u),l.distance=h;break;case"spot":l=new Du(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class m1{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){const s=[];e.color=new Ee(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}}class g1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class x1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}}class _1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class v1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class y1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],vn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class M1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class S1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(a[0],a[1],a[2],vn),Promise.all(r)}}class b1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class E1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(a[0],a[1],a[2],vn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(r)}}class w1{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class T1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class A1{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class R1{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class C1{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class P1{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class L1{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const g of h){const M=new Oe,m=new I,p=new oi,x=new I(1,1,1),_=new Fi(g.geometry,g.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,M.compose(m,p,x));for(const v in c)if(v==="_COLOR_0"){const R=c[v];_.instanceColor=new Hl(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Pt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Yd="glTF",Br=12,Nf={JSON:1313821514,BIN:5130562};class I1{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Br,r=new DataView(e,Br);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Nf.JSON){const l=new Uint8Array(e,Br+o,a);this.content=n.decode(l)}else if(c===Nf.BIN){const l=Br+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class D1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=$l[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=$l[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=or[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const g in d.attributes){const M=d.attributes[g],m=c[g];m!==void 0&&(M.normalized=m)}h(d)},a,l,vn,f)})})}}class N1{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class U1{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Kd extends mo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,M=g-l,m=-2*d+3*f,p=d-f,x=1-m,_=p-f+h;for(let v=0;v!==a;v++){const R=o[M+v+a],T=o[M+v+c]*u,A=o[g+v+a],w=o[g+v]*u;r[v]=x*R+_*T+m*A+p*w}return r}}const F1=new oi;class O1 extends Kd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return F1.fromArray(r).normalize().toArray(r),r}}const Un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uf={9728:_n,9729:gn,9984:nd,9985:ua,9986:kr,9987:zn},Ff={33071:Qi,33648:Sa,10497:Oi},kc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$l={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B1={CUBICSPLINE:void 0,LINEAR:eo,STEP:Qr},Gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function z1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function ms(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function k1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function G1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function H1(i){let e;const t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hc(t.attributes):e=i.indices+":"+Hc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Hc(i.targets[n]);return e}function Hc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const W1=new Oe;class X1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new d1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Zm(this.options.manager):this.textureLoader=new eg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ms(r,a,s),Ci(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(jr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=kc[s.type],a=or[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Zt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=kc[s.type],l=or[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let M,m;if(d&&d!==h){const p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let _=t.cache.get(x);_||(M=new l(a,p*d,s.count*d/u),_=new bd(M,d/u),t.cache.add(x,_)),m=new no(_,c,f%d/u,g)}else a===null?M=new l(s.count*c):M=new l(a,f,s.count*c),m=new Zt(M,c,g);if(s.sparse!==void 0){const p=kc.SCALAR,x=or[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new x(o[1],_,s.sparse.count*p),T=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new Zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,w=R.length;A<w;A++){const b=R[A];if(m.setX(b,T[A*c]),c>=2&&m.setY(b,T[A*c+1]),c>=3&&m.setZ(b,T[A*c+2]),c>=4&&m.setW(b,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Uf[f.magFilter]||gn,u.minFilter=Uf[f.minFilter]||zn,u.wrapS=Ff[f.wrapS]||Oi,u.wrapT=Ff[f.wrapT]||Oi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==_n&&u.minFilter!==gn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(M){const m=new Ht(M);m.needsUpdate=!0,f(m)}),t.load(jr.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ci(h,o),h.userData.mimeType=o.mimeType||V1(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new po,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new za,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return st}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){const h=s[ot.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],vn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Ft)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);const u=r.alphaMode||Gc.OPAQUE;if(u===Gc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Gc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ot){const h=r.emissiveFactor;a.emissive=new Ee().setRGB(h[0],h[1],h[2],vn)}return r.emissiveTexture!==void 0&&o!==Ot&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&ms(s,h,r),h})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Of(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=H1(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Of(new xt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?z1(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){const M=u[d],m=o[d];let p;const x=l[d];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Q0(M,x):new Pe(M,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Un.TRIANGLE_STRIP?p.geometry=Cf(p.geometry,fd):m.mode===Un.TRIANGLE_FAN&&(p.geometry=Cf(p.geometry,kl));else if(m.mode===Un.LINES)p=new Ad(M,x);else if(m.mode===Un.LINE_STRIP)p=new ka(M,x);else if(m.mode===Un.LINE_LOOP)p=new sm(M,x);else if(m.mode===Un.POINTS)p=new Ga(M,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&G1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ci(p,r),m.extensions&&ms(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ms(s,h[0],r),h[0];const f=new $e;r.extensions&&ms(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(w0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new go(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new Oe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new yu(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],g=s.samplers[d.sampler],M=d.target,m=M.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],g=h[2],M=h[3],m=h[4],p=[];for(let x=0,_=f.length;x<_;x++){const v=f[x],R=d[x],T=g[x],A=M[x],w=m[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=n._createAnimationTracks(v,R,T,A,w);if(b)for(let y=0;y<b.length;y++)p.push(b[y])}return new Vm(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,W1)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Td:l.length>1?u=new $e:l.length===1?u=l[0]:u=new Pt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ci(u,r),r.extensions&&ms(n,u,r),r.matrix!==void 0){const h=new Oe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new $e;n.name&&(r.name=s.createUniqueName(n.name)),Ci(r,n),n.extensions&&ms(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof Pn||f instanceof Ht)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Ki[r.path]===Ki.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Ki[r.path]){case Ki.weights:l=mr;break;case Ki.rotation:l=gr;break;case Ki.position:case Ki.scale:l=xr;break;default:switch(n.itemSize){case 1:l=mr;break;case 2:case 3:default:l=xr;break}break}const u=s.interpolation!==void 0?B1[s.interpolation]:eo,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+Ki[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jl(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof gr?O1:Kd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function q1(i,e,t){const n=e.attributes,s=new an;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){const u=Jl(or[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const M=Jl(or[f.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new xi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Of(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=$l[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Ci(i,e),q1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?k1(i,e.targets,t):i})}const Y1={src:"1946_ford_deluxe",L:5.03,paint:[],glass:["glass.018","iglass.015"],tyre:["wheel.015"],drop:["Icosphere"],move:{Object_29:[0,-2.235,0],Object_31:[0,-2.235,0]},flip:!0,autoMods:!0},K1={src:"1956_chevrolet_bel_air_nomad",L:5.03,paint:["Body_Paint"],glass:["Glass_EEVEE_002"],tyre:["Tyre","Tyre-Base"],chrome:["Chrome","Rim-2"],flip:!0,recolor:{"Body_Paint-2":[.855,.807,.61]},whitewall:[.63,.77],aerial:.67,paint2Mats:["Body_Paint-2"],autoMods:!0},j1={src:"1957_buick_roadmaster",L:5.49,paint:["body"],glass:["glass"],tail:["glass_r"],tyre:["material"],chrome:["chrome","material_10"],recolor:{white:[.86,.85,.81]}},Z1={src:"1958_pontiac_bonneville_hardtop",L:5.39,paint:["white_body__prim","white_body__prim_env_6_spec","white_body__prim_spec","roof__prim"],glass:["chrome2__env_6_spec_trans"],tail:["vehiclelights128__RL","vehiclelights128__RR"],tyre:["tyre_sidewall","tyre_tre"],chrome:["bron__env_29_spec"],cut:[[.1,.385,-.335,.335,.28,.97],[3.2,3.26,.72,.78,.9,1.21],[.79,.86,-.75,-.68,.9,1.25]]},$1={src:"ford_thunderbird_coupe_1961",L:5.2,paint:["carpaint","beige"],glass:["windowglass","clearglass"],tail:["redglass"],tyre:["tire","tire_white"],chrome:["chrome"],dropMats:["Material__1","Material__2","Material__3","Material__4"],whitewall:[.63,.77]},J1={src:"ford_galaxie_500_4door_hardtop_1963",L:5.33,paint:["carpaint"],glass:["windowglass","clearglass"],tail:["redglass"],tyre:["tire"],chrome:["chrome"],dropMats:["Material__1","Material__2","Material__3","Material__4"],lower:.04,whitewall:[.63,.77],aerial:.67,autoMods:!0},Q1={src:"1953_buick_skylark_convertible",L:5.31,paint:["material_0"],glass:["material_2"],tyre:["material_10"],flip:!0,twoToneLine:[[0,.52],[1.72,.52],[1.75,.34],[1.8,.34],[2,.42],[2.2,.5],[2.4,.56],[2.6,.61],[2.8,.67],[3,.7],[3.2,.72],[3.4,.74],[3.6,.75],[3.8,.76],[4,.765],[4.38,.77],[4.42,0],[5.4,0]]},eM={src:"mercury_lead_sled_1949_lowpoly_for_3d_printing",L:5.28,paint:["Scene_-_Root"],wheels:[[1.385,.9,.33],[4.42,.965,.33]],whitewall:[.56,.86],regions:[{role:"ivory",wheel:[0,.54],y:[.7,.975],z:[0,.7],x:[3.8,5.1]},{role:"ivory",wheel:[0,.54],y:[.7,.93],z:[0,.7],x:[.9,1.9]},{role:"tyre",wheel:[0,1.02],y:[.55,.975],z:[0,.7],x:[3.8,5.1]},{role:"tyre",wheel:[0,1.02],y:[.55,.93],z:[0,.7],x:[.9,1.9]},{role:"glass",x:[1.25,4.1],z:[.97,1.32],nz:[-1,.6]},{role:"chrome",x:[0,.25],z:[.12,.6]},{role:"chrome",x:[5,5.3],z:[.12,.62]}],twoToneLine:[[0,0],[.55,0],[.6,.5],[4,.56],[4.06,0],[5.4,0]],spear:!0,satin:!0,parts:[{role:"paint",c:[.335,.81,.6],s:[.06,.145,.115]},{role:"chrome",c:[.262,.8,.6],s:[.035,.13,.045]},{role:"tail",c:[.254,.8,.6],s:[.038,.118,.034]}]},tM={src:"mercury_eight_coupe_2door_1949",L:5.28,paint:["carpaint"],glass:["windowglass","clearglass"],tail:["redglass"],tyre:["tire","tire_white"],chrome:["chrome","material"],dropMats:["Material__1","Material__2","Material__3","Material__4"],whitewall:[.56,.8],lower:.05,splitWheels:!0,stockCut:[{name:"ornament",box:[4.6,5.12,-.07,.07,1.03,1.2]}],parts:[],autoMods:!0,customLine:[[0,0],[.5,0],[.56,.56],[4,.6],[4.06,0],[5.4,0]]},nM={src:"tucker_torpedo_1948_scale1_50_for_3d_printing",L:5.56,paint:["Scene_-_Root"],flip:!0,wheels:[[1.324,.978,.36],[4.694,.978,.36]],whitewall:[.6,.8],regions:[{role:"steel",wheel:[0,.55],y:[.6,.99],z:[0,.75]},{role:"tyre",wheel:[0,.96],y:[.45,.985],z:[0,.75]},{role:"glass",x:[3.55,4.02],z:[1.12,1.56],y:[0,.62],nx:[.35,1],nz:[.3,.86]},{role:"glass",x:[1.45,4.2],z:[1.12,1.47],nz:[-1,.65]},{role:"chrome",x:[0,.25],z:[.12,.58]},{role:"chrome",x:[5.3,5.6],z:[.12,.6]}],parts:[{role:"chrome",c:[5.235,.8,.82],s:[.025,.105,.105]},{role:"lamp",c:[5.25,.8,.82],s:[.03,.088,.088]},{role:"chrome",c:[5.465,0,.89],s:[.025,.1,.1]},{role:"lamp",c:[5.48,0,.89],s:[.03,.082,.082]},{role:"black",c:[1.85,.952,.66],s:[.085,.008,.15]},{role:"chrome",c:[1.79,.958,.66],s:[.008,.006,.135]},{role:"chrome",c:[1.82,.958,.66],s:[.008,.006,.135]},{role:"chrome",c:[1.85,.958,.66],s:[.008,.006,.135]},{role:"chrome",c:[1.8800000000000001,.958,.66],s:[.008,.006,.135]},{role:"chrome",c:[1.9100000000000001,.958,.66],s:[.008,.006,.135]},{role:"glass",c:[1.2,0,.006],s:[.3,.4,0],decal:4},{role:"chrome",c:[.55,.74,.02],s:[.32,.022,.035],snap:"z"},{role:"tail",c:[.27,.74,.03],s:[.07,.026,.03],snap:"z"},{role:"tail",c:[1.324,0,.36],s:[.035,.008,.035],snap:"y"},{role:"tail",c:[4.694,0,.36],s:[.035,.008,.035],snap:"y"}]},iM={src:"variety_pack_1950s",group:"surferwagon",pca:!0,zup:!0,L:5.08,paint:["red_paint_metallic"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},sM={src:"variety_pack_1950s",group:"hudson",pca:!0,zup:!0,L:5.3,paint:["green_metallic"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},rM={src:"variety_pack_1950s",group:"corvette",pca:!0,zup:!0,L:4.24,paint:["material"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0,autoMods:!0,wheelMats:["tyre"],factoryWW:!0},oM={src:"variety_pack_1950s",group:"buick_50",pca:!0,zup:!0,L:5.2,paint:["paint_black"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0,autoMods:!0,wheelMats:["tyre"],factoryWW:!0},aM={src:"variety_pack_1950s",group:"54buick",pca:!0,zup:!0,L:5.24,paint:["blue_metallic"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},cM={src:"variety_pack_1950s",group:"clipper",pca:!0,zup:!0,L:5.46,paint:["packard_red"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},lM={src:"variety_pack_1950s",group:"packard caribbean",pca:!0,zup:!0,L:5.55,paint:[],chrome:[],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],alphaMats:["oldslogo","car_logo_diffuse","platesandbadges.001","platesandbadges","number_plate_diffuse.001","clipper_grille","buick_dash"],texMax:1024,tris:12e4,webp:!0,reassign:[{from:"wheel_bake_material",to:"paint_white_real",box:[3.7,4.2,.86,1.2,.46,.7]}]},uM={src:"variety_pack_1950s",group:"patrician",pca:!0,zup:!0,L:5.55,paint:["bronze_paint"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},hM={src:"variety_pack_1950s",group:"buick_conv",pca:!0,zup:!0,L:5.2,paint:["metallic_paint"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},fM={src:"variety_pack_1950s",group:"buick_coupe",pca:!0,zup:!0,L:5.2,paint:["red_paint_metallic"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},dM={src:"variety_pack_1950s",group:"buickwagon",pca:!0,zup:!0,L:5.3,paint:["creme_paint"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},pM={src:"variety_pack_1950s",group:"fordpolice",pca:!0,zup:!0,L:5,paint:[],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},mM={src:"variety_pack_1950s",group:"taxi",pca:!0,zup:!0,L:5.07,paint:[],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},gM={src:"variety_pack_1950s",group:"trailer",pca:!0,zup:!0,L:6,paint:[],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},xM={src:"variety_pack_1950s",group:"usps jeep",pca:!0,zup:!0,L:3.4,paint:[],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},_M={src:"variety_pack_1950s",group:"van",pca:!0,zup:!0,L:4.9,paint:["blue_metallic"],chrome:["Metallic","Metallic.001","chrome_shiny.001","chrome_shiny","chrome","metal.003"],glass:["Glass","Glass.001"],tail:["tail_light","tail_light.001"],lamp:["headlight_glass","headlight_glass.001"],texMax:1024,tris:12e4,webp:!0},vM={src:"hudson_hornet",L:5.3,paint:["hudsonpaint"],chrome:["Metallic","chrome","chrome_shiny"],glass:["Glass"],tail:["tail_light"],lamp:["headlight_glass"],texMax:1024,tris:12e4,webp:!0},yM={sedan49:Y1,nomad56:K1,roadmaster57:j1,bonneville58:Z1,tbird61:$1,mid65:J1,skylark53:Q1,sled49:eM,coupe49m:tM,torpedo48:nM,woody49:iM,hudson51:sM,vette53:rM,buick50:oM,buick54:aM,clipper56:cM,caribbean56:lM,patrician56:uM,buick50conv:hM,buick51:fM,wagon54:dM,police49:pM,taxi56:mM,trailer:gM,mailjeep:xM,panelvan:_M,hornet51:vM},ja={},jd=yM;async function MM(i){const e=new f1;for(const t of i)try{ja[t]=(await e.loadAsync(`cars/${t}.glb`)).scene}catch{}}function ns(i,{paint:e=10688026,lights:t=0,metal:n=0,paint2:s=15526367,metal2:r=0,mods:o=[],satin:a=!1}={}){const c=o.includes("tone"),l=o.includes("spear"),h=ja[i].clone(!0),f=jd[i]||{},d=f.satin||a?new Sn({color:e,metalness:.05,roughness:.62,clearcoat:0}):new Sn({color:e,metalness:n?.55:.05,roughness:n?.32:.22,clearcoat:1,clearcoatRoughness:.02}),g=f.twoToneLine||(c||l)&&f.customLine;if(g){const v=new Ee(s),R=r?.55:.05,T=r?.32:.22,A=g.map(([w,b])=>new he(w,b));for(;A.length<24;)A.push(A[A.length-1].clone());d.onBeforeCompile=w=>{Object.assign(w.uniforms,{uTT:{value:A},uTTn:{value:g.length},uC2:{value:v}}),w.vertexShader=w.vertexShader.replace("void main() {",`varying vec3 vTT;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTT = position;`),w.fragmentShader=w.fragmentShader.replace("void main() {",`varying vec3 vTT; uniform vec2 uTT[24]; uniform int uTTn; uniform vec3 uC2;
float ttz(float x) { if (x <= uTT[0].x) return uTT[0].y; for (int i = 1; i < 24; i++) { if (i >= uTTn) break; if (x <= uTT[i].x) return mix(uTT[i - 1].y, uTT[i].y, (x - uTT[i - 1].x) / max(1e-5, uTT[i].x - uTT[i - 1].x)); } return uTT[uTTn - 1].y; }
void main() { float ttH = ttz(vTT.x); bool ttLow = vTT.y < ttH; bool ttSp = ${f.spear||l?"true":"false"} && ttH > 0.05 && abs(vTT.y - ttH) < 0.011;`).replace("#include <color_fragment>",`#include <color_fragment>
if (ttLow) diffuseColor.rgb = uC2; if (ttSp) diffuseColor.rgb = vec3(0.92);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if (ttLow) metalnessFactor = ${R.toFixed(2)}; if (ttSp) metalnessFactor = 1.0;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (ttLow) roughnessFactor = ${T.toFixed(2)}; if (ttSp) roughnessFactor = 0.12;`)}}const M=new Sn({color:s,metalness:r?.55:.05,roughness:f.satin||a?.62:r?.32:.22,clearcoat:f.satin||a?0:1,clearcoatRoughness:.02}),m=new Sn({color:527120,metalness:.2,roughness:.02,transparent:!0,opacity:.93,clearcoat:1,side:Ct}),p=new st({color:16053492,metalness:1,roughness:.05});h.traverse(v=>{if(!v.isMesh)return;v.castShadow=v.receiveShadow=!0;const R=T=>{const A=T.name;if(A==="Paint")return d;if(f.paint2Mats&&f.paint2Mats.includes(A))return M;if(A==="Glass")return m;if(A==="Chrome")return p;if(A==="TailLight"){const w=T.clone();return w.emissiveIntensity=t?3:.05,w}if(A==="HeadLamp"){const w=T.clone();return w.emissiveIntensity=t?4:0,w}return T};v.material=Array.isArray(v.material)?v.material.map(R):R(v.material)});const x=v=>(v.name||"")+"|"+(v.parent&&v.parent.name||"");h.traverse(v=>{if(!v.isMesh)return;const R=x(v),T=R.match(/(?:^|\|)W?_?MOD_([a-z]+)/i);T&&(v.visible=o.includes(T[1])),/(^|\|)STOCK_/.test(R)&&o.includes("shave")&&(v.visible=!1),o.includes("low")&&!/(^|\|)W_/.test(R)&&(v.position.y-=.06)});const _=new an().setFromObject(h);return h.userData={L:_.max.x-_.min.x,W:_.max.z-_.min.z,isCar:!0},h}const ws=i=>!!ja[i],Zd={bonneville58:[14453925,0],mid65:[4886178,1],tbird61:[5120544,1],roadmaster57:[8166594,0],nomad56:[6985407,0,15525064,0],skylark53:[15526367,0,2241322,1],coupe49m:[4855072,1],sled49:[1974049,0,11843256,1],torpedo48:[9087430,1],woody49:[9313046,1],hornet51:[1845828,1],hudson51:[3103292,1],vette53:[15658212,0],buick50:[1315862,0],buick54:[8825044,1],clipper56:[14251886,0],caribbean56:[8366038,1],patrician56:[10238762,1],buick50conv:[2832981,1],buick51:[11739678,1],wagon54:[15194303,0],panelvan:[9418464,0]},SM={sedan49:"sedan49",coupe49m:"coupe49m",sled49:"sled49",torpedo48:"torpedo48",fast64:"fast64",mid65:"mid65",coupe55:"buick50",ht57:"nomad56",compact61:"vette53"},Ts=i=>SM[i]||i,$d={sedan49:[["Florentine Blue",4543842,0],["Cayuga Blue",1317416,0],["Capri Blue Poly",3227217,1],["Fathom Blue",1250596,0],["Botsford Blue Green",4015685,0],["Navy Blue",1118238,0],["Modern Blue",1251098,0],["Seminole Brown",5055771,0],["Conestoga Tan Poly",5914417,1],["Silver Sand Poly",6509900,1],["Harbor Gray",7961192,0],["Palisade Gray",3820103,0],["New Castle Gray",8421746,0],["Phoebe Gray Poly",5462370,1],["Cotswold Gray Poly",4078905,1],["Sheffield Gray Poly",4541005,1],["Dark Slate Gray Poly",3157553,1],["Lochhaven Green",4672566,0],["Light Moonstone Gray",9143414,0],["Niles Blue Green",5072991,0],["Village Green",1975330,0],["Willow Green",1251095,0],["Greenfield Green",1251094,0],["Mayfair Maroon",3019029,0],["Moselle Maroon",2363667,0],["Dynamic Maroon",3084820,0],["Black",723724,0]],coupe49m:[["Alberta Blue",1053467,0],["Alaska Gray Poly",4738903,1],["Biscay Blue Poly",1845825,1],["Dakota Gray",10131336,0],["Cairo Gray",10524294,0],["Royal Bronze Maroon Poly",3019797,1],["Midland Maroon Poly",3742489,1],["Tampico Red Poly",4792094,1],["Bermuda Cream",13940597,0],["Lima Tan Poly",5852479,1],["Haiti Beige",10522481,0],["Banff Green Poly",3293757,1],["Berwick Green Poly",4674637,1],["Black",723724,0]],buick50:[["Sunmist Gray Poly",3223856,1],["Verde Green",1317143,0],["Allendale Green",1911332,0],["Royal Maroon Poly",2626325,1],["Cirrus Green Poly",4019795,1],["Old Ivory",15324825,0],["Cumberland Gray Poly",8617325,1],["Imperial Blue Poly",987933,1],["Olympic Blue Poly",3557460,1],["Geneva Green Poly",1715242,1],["Cumberland Gray",9538167,0],["Niagara Green",12440507,0],["Black",723724,0]],vette53:[["Polo White",15526108,0],["Driftwood Gray",11843502,0],["Surf Green",10534566,0],["Horizon Blue",8097690,0],["Target Red",8329495,0],["Campus Cream",14735781,0],["Madeira Maroon Poly",3545366,1],["Sungold",10062152,0],["Woodland Green Poly",1848882,1],["India Ivory",13028025,0],["Onyx Black",723724,0]],nomad56:[["Pinecrest Green",7451561,0],["Nassau Blue",6854835,0],["Dusk Plum Poly",6762044,1],["Sherwood Green Poly",1785150,1],["Crocus Yellow",14475154,0],["Dawn Gray Poly",6184801,1],["Adobe Beige",14600104,0],["Harbor Blue Poly",2246240,1],["Matador Red",12197654,0],["Twilight Turquoise",2314611,0],["Dune Beige",15586739,0],["Laurel Green Poly",8094297,1],["Sierra Gold Poly",7485995,1],["Onyx Black",723724,0],["India Ivory",15262412,0]],fast64:[["Tuxedo Black",723724,0],["Silver Blue Poly",7374741,1],["Daytona Blue Poly",1843243,1],["Riverside Red",11021608,0],["Saddle Tan Poly",9734001,1],["Ermine White",15723223,0],["Sebring Silver Poly",11119789,1]],mid65:[["Raven Black",723724,0],["Corinthian White",16511968,0],["Rangoon Red",11346984,0],["Viking Blue Poly",5340056,1],["Oxford Blue Poly",2439238,1],["Ming Green Poly",4292492,1],["Silver Moss Poly",7900793,1],["Champagne Poly",9803657,1],["Sandshell Beige",13484711,0],["Chestnut Poly",7483688,1],["Rose Beige Poly",9469815,1],["Heritage Burgundy Poly",3679011,1],["Glacier Blue",11788517,0],["Peacock Blue",5615029,0],["Castilian Gold Poly",9935244,1]]},Zr={"Candy Apple":[10162462,1],Turquoise:[4171688,0],"Kelly Green":[3107644,0],"Midnight Blue":[1845828,1],Sunburst:[15254855,0],Orchid:[10115726,1],Copper:[9063210,1],Pearl:[15656656,0],Primer:[2763565,-1],Silver:[12106944,1],Coral:[14840411,0],"Sky Blue":[7315408,0]},Bf=i=>{const e=typeof PAINTS<"u"?PAINTS.find(([,t])=>t.toLowerCase()===String(i).toLowerCase()):null;return e?e[0]:null},Qo=(i,e)=>e&&($d[i]||[]).find(t=>t[0]===e),bM=i=>($d[Ts(i)]||[]).map(([e,t,n])=>({name:e,metal:n,css:"#"+t.toString(16).padStart(6,"0")}));function xo(i){const e=Ts(i.body),t=(i.mods||[]).filter(s=>Jd(i.body).includes(s));let n;if(i.finish==="factory"){const s=Zd[e]||[10688026,0];n={model:e,paint:s[0],metal:s[1],paint2:s[2]??s[0],metal2:s[3]??s[1],name:"factory"}}else if(Qo(e,i.colour)){const[s,r,o]=Qo(e,i.colour);n={model:e,paint:r,metal:o,paint2:r,metal2:o,name:s}}else{const s=Bf(i.paint),r=Zr[s]||[7829367,0];n={model:e,paint:r[0],metal:Math.max(0,r[1]),paint2:r[0],metal2:Math.max(0,r[1]),satin:r[1]<0,name:s}}if(t.includes("tone")&&Qo(e,i.colour2)){const[s,r,o]=Qo(e,i.colour2);n.paint2=r,n.metal2=o,n.name2=s}else if(t.includes("tone")){const s=Bf(i.paint2),r=Zr[s]||Zr.Silver;n.paint2=r[0],n.metal2=Math.max(0,r[1]),n.name2=s||"Silver"}return n.mods=t,n}const Vc={};function Jd(i){const e=Ts(i);if(Vc[e])return Vc[e];const t=ja[e];if(!t)return[];const n=new Set;let s=!1;return t.traverse(r=>{const o=(r.name||"")+"|"+(r.parent&&r.parent.name||""),a=o.match(/(?:^|\|)W?_?MOD_([a-z]+)/i);a&&n.add(a[1]),/(^|\|)STOCK_/.test(o)&&n.add("shave"),/(^|\|)W_/.test(o)&&(s=!0)}),s&&n.add("low"),(jd[e]||{}).customLine&&(n.add("tone"),n.add("spear")),Vc[e]=["low","skirt","moon","steel","ww","shave","tone","spear"].filter(r=>n.has(r))}const EM=i=>{const e=Zd[Ts(i)];if(!e)return null;const t=n=>"#"+n.toString(16).padStart(6,"0");return e[2]!==void 0?`linear-gradient(${t(e[0])} 50%, ${t(e[2])} 50%)`:t(e[0])},zr=new I;function Nn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;zr.copy(e),zr[n]=0,zr.normalize();const l=.5*o/(o+a),u=1-zr.angleTo(i)/c;return Math.sign(zr[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Qd extends $t{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new I,M=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Nn(g,c,"z","y",r,n),f[p+1]=1-Nn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Nn(g,c,"z","y",r,n),f[p+1]=1-Nn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-Nn(g,c,"x","z",r,e),f[p+1]=Nn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Nn(g,c,"x","z",r,e),f[p+1]=1-Nn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-Nn(g,c,"x","y",r,e),f[p+1]=1-Nn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=Nn(g,c,"x","y",r,e),f[p+1]=1-Nn(g,c,"y","x",r,t);break}}}let ao=null,Ql=7;const Gu=(i,e=7)=>{ao=i,Ql=e},rt=()=>(Ql=Ql*16807%2147483647)/2147483647,pe=(i,e=.8,t=0,n={})=>new st({color:i,roughness:e,metalness:t,...n}),Mt=(i,e,t=0,n=0,s=0,r={})=>{const o=new Pe(i,e);return o.position.set(t,n,s),r.rx&&(o.rotation.x=r.rx),r.ry&&(o.rotation.y=r.ry),r.rz&&(o.rotation.z=r.rz),o.castShadow=r.cast??!0,o.receiveShadow=!0,(r.parent||ao).add(o),o},ze=(i,e,t,n,s,r,o,a)=>Mt(new $t(i,e,t),n,s,r,o,a),Li=(i,e,t,n,s,r,o,a,c)=>Mt(new Qd(i,e,t,3,n),s,r,o,a,c),dn=(i,e,t,n,s,r,o={})=>Mt(new jt(o.r2??i,i,e,o.seg??28),t,n,s,r,o);function Bt(i,e,t,n){const s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);const r=new Ha(s);return r.colorSpace=Ft,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Oi,r.repeat.set(...n)),r}const ar=(i,e,t,n,s,r)=>{for(let o=0;o<n;o++){i.globalAlpha=s*rt(),i.fillStyle=r[Math.floor(rt()*r.length)];const a=1+rt()*3;i.fillRect(rt()*e,rt()*t,a,a)}i.globalAlpha=1};function Hu(i,e,t,n=0){const s=new ri({side:en,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ee(i)},mid:{value:new Ee(e)},hor:{value:new Ee(t)}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 top,mid,hor; varying vec3 vP; void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, mid, smoothstep(0.,.15,h)); c = mix(c, top, smoothstep(.15,.7,h)); gl_FragColor = vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});if(ao.add(new Pe(new ki(1500,32,16),s)),n){const r=[];for(let a=0;a<n;a++){const c=rt()*6.28,l=.1+rt()*1.4;r.push(Math.cos(c)*Math.cos(l)*1400,Math.sin(l)*1400,Math.sin(c)*Math.cos(l)*1400)}const o=new xt;o.setAttribute("position",new Ke(r,3)),ao.add(new Ga(o,new po({color:16777215,size:1.6,sizeAttenuation:!1,fog:!1})))}}const Ms=(i,e,t,n,s,r=0,o=!1)=>{const a=new Ya(i,e,r,2);return a.position.set(t,n,s),o&&(a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-5e-4,a.shadow.radius=4),ao.add(a),a},Za=Bt(256,256,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);n.addColorStop(0,"rgba(0,0,0,.85)"),n.addColorStop(.6,"rgba(0,0,0,.45)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)}),zf={nomad56:{eye:[.46,1.24,-.19]},buick50:{eye:[.5,1.32,-.19]},vette53:{eye:[.4,1,-.19]},fast64:{eye:[.42,.98,-.19]},sedan49:{eye:[.51,1.35,-.17]},coupe49m:{eye:[.51,1.36,-.19]},mid65:{eye:[.535,1.22,-.19]},sled49:{eye:[.51,1.2,-.19],dashFrom:"buick50"},torpedo48:{eye:[.5,1.3,-.19],dashFrom:"buick50"}},wM={eye:[.5,1.2,-.19]},TM={x0:.22,x1:1.5,y0:-.85,y1:.12,side:.1},AM={nomad56:{c:[.64,-.239,-.098],tilt:.35,r:.22},buick50:{c:[.395,-.235,.019],tilt:.6,r:.23},vette53:{c:[.483,-.154,-.034],tilt:.2,r:.18},fast64:{c:[.347,-.195,-.013],tilt:.3,r:.18},sedan49:{c:[.392,-.257,.063],tilt:.5,r:.2},coupe49m:{c:[.437,-.295,-.04],tilt:.55,r:.23},mid65:{c:[.5,-.332,-.025],tilt:.65,r:.19}},Jn=2.4,$s=402.336,ai=$s+260,gs=-90;function RM(i){const e=new os;Gu(e,i==="strip"?11:5);const t=i==="mexico";e.fog=new fo(t?1316389:658716,120,t?1400:900),Hu(131850,t?1053740:659236,t?3813448:1843768,500),e.add(new qa(8952268,t?2760728:2105376,t?1:.9));const n=new rs(12570879,t?1.3:.5);if(n.position.set(80,200,120),e.add(n),!t){const w=new rs(16773592,1.9);w.position.set(-40,60,30),e.add(w)}const s=0;if(t)return CM(e);const r=Bt(256,1024,(w,b,y)=>{w.fillStyle="#2c2c30",w.fillRect(0,0,b,y),ar(w,b,y,9e3,.35,["#1d1d20","#3b3b40","#151517"])},[1,ai/40]),o=Jn*2+5,a=ze(ai-gs,.4,o,pe(16777215,.9,0,{map:r}),(ai+gs)/2,s-.2,0,{cast:!1});a.material.map.rotation=Math.PI/2,a.material.map.repeat.set(ai/40,1);const c=pe(15921382,.7),l=pe(15909424,.7);for(let w=gs;w<ai;w+=6)ze(3,.02,.14,l,w+1.5,s+.01,0,{cast:!1});for(const w of[-o/2+.6,o/2-.6])ze(ai-gs,.02,.14,c,(ai+gs)/2,s+.01,w,{cast:!1});ze(.35,.02,o-1.2,c,0,s+.012,0,{cast:!1});const u=Bt(256,64,(w,b,y)=>{for(let E=0;E<16;E++)for(let L=0;L<4;L++)w.fillStyle=(E+L)%2?"#111":"#f4f4f4",w.fillRect(E*16,L*16,16,16)});ze(1.4,.02,o-1.2,pe(16777215,.7,0,{map:u}),$s,s+.013,0,{cast:!1,ry:Math.PI/2});const h=pe(11739674,.5),f=pe(9080726,.4,.6);for(const w of[-o/2-.4,o/2+.4])dn(.15,7,f,$s,s+3.5,w);const d=Bt(512,96,(w,b,y)=>{w.fillStyle="#b3221a",w.fillRect(0,0,b,y),w.fillStyle="#fff",w.font="bold 64px Georgia",w.textAlign="center",w.textBaseline="middle",w.fillText("FINISH",b/2,y/2+4)});ze(.2,1.4,o+1.2,h,$s,s+6.4,0);for(const w of[1,-1]){const b=new Pe(new ht(o+1.2,1.4),new Ot({map:d}));b.position.set($s-w*.11,s+6.4,0),b.rotation.y=w*-Math.PI/2,e.add(b)}const g=pe(14210248,.85);for(const w of[-o/2-.25,o/2+.25])ze(ai-gs,.9,.3,g,(ai+gs)/2,s+.45,w);const M=w=>Bt(256,96,(b,y,E)=>{b.fillStyle="#f4f2ea",b.fillRect(0,0,y,E),b.fillStyle="#111",b.font="bold 60px Georgia",b.textAlign="center",b.textBaseline="middle",b.fillText(w,y/2,E/2+3)});for(const[w,b]of[[18.29,"60'"],[100.58,"330'"],[201.17,"1/8"],[304.8,"1000'"]]){const y=new Pe(new ht(2.2,.82),new st({map:M(b),roughness:.8}));y.position.set(w,s+1.6,-o/2-.42),e.add(y),dn(.05,1.2,f,w,s+.9,-o/2-.45)}const m=new st({color:16774352,emissive:16770728,emissiveIntensity:3});for(let w=-60;w<ai;w+=60)for(const b of[-o/2-1.6,o/2+1.6])dn(.12,11,f,w,s+5.5,b),ze(1.4,.3,.5,m,w,s+11,b,{cast:!1});Ms(16770736,60,0,s+10,0,70),Ms(16770736,60,$s,s+10,0,70);const p=ep(e,s,f),x=new $e;x.position.set(-30,s,-o/2-6),e.add(x);for(let w=0;w<4;w++)ze(40,.4,1.4,pe(7040886,.8),0,.5+w*.55,-w*1.4,{parent:x});const _=[15254855,12597547,4171688,3107644,15658734,10115726,7315408],v=new Fi(new wu(.22,.6,3,6),new st({roughness:.8}),120),R=new Oe,T=new Ee;for(let w=0;w<120;w++){const b=w%4;R.makeTranslation(-19+rt()*38,1.25+b*.55,-b*1.4+(rt()-.5)*.3),v.setMatrixAt(w,R),v.setColorAt(w,T.setHex(_[w%_.length]))}x.add(v);const A=Bt(512,128,(w,b,y)=>{w.fillStyle="#07080f",w.fillRect(0,0,b,y);for(let E=0;E<900;E++)rt()>.55&&(w.fillStyle=rt()>.3?"#e8c56a":"#8fb4d8",w.fillRect(rt()*b,20+rt()*(y-24),2,2))});for(let w=0;w<26;w++){const b=-200+w*40+rt()*20,y=10+rt()*30,E=260+rt()*120;ze(24+rt()*20,y,16,pe(723988,.9,0,{emissive:16777215,emissiveMap:A,emissiveIntensity:.7}),b,y/2+0,-E,{cast:!1})}{const w=new Pe(new ht(4e3,4e3),pe(858640,1));w.rotation.x=-Math.PI/2,w.position.y=-.21,e.add(w)}return{scene:e,H:s,lights:p,smoke:tp(e,s),half:o/2}}function ep(i,e,t,n=!1){const s=new $e;s.position.set(6,e-(n?.9:0),0),i.add(s),dn(.08,2.6,t,0,1.3,0,{parent:s}),ze(.3,1.5,.5,pe(1118481,.6),0,2.2,0,{parent:s});const r=[];for(let o=0;o<5;o++)for(const a of[-.13,.13]){const c=o<3?16756768:o===3?3211088:16719904,l=new st({color:2236962,emissive:c,emissiveIntensity:0}),u=new Pe(new ki(.09,12,8),l);u.position.set(-.17,2.75-o*.26,a),s.add(u),r.push([o,l])}return(o,a)=>{for(const[c,l]of r){const u=c<3?o>=-1.5+c*.5:c===3?o>=0&&!a:a;l.emissiveIntensity=u?4:0,l.color.setHex(u?16777215:2236962)}}}const un=900;function CM(i){const e=Jn*2+2.8,t=0,n=new $e;i.add(n);const s=Bt(256,1024,(p,x,_)=>{p.fillStyle="#26262a",p.fillRect(0,0,x,_),ar(p,x,_,12e3,.4,["#1a1a1d","#34343a","#2f2b26"])},[1,1]),r=ze(un*4,.2,e,pe(16777215,.95,0,{map:s}),un,-.1,0,{cast:!1,parent:n});r.material.map.rotation=Math.PI/2,r.material.map.repeat.set(un*4/40,1);const o=pe(14266410,.8);for(let p=-un;p<un*3;p+=12)ze(4,.02,.12,o,p+2,.01,0,{cast:!1,parent:n});for(const p of[-e/2+.25,e/2-.25])ze(un*4,.02,.1,pe(12104872,.9),un,.01,p,{cast:!1,parent:n});const a=new $e;i.add(a);const c=new Pe(new ht(6e3,6e3),pe(3813412,1));c.rotation.x=-Math.PI/2,c.position.y=-.2,a.add(c);const l=pe(4864554,.95);for(let p=-un;p<un*3;p+=45)dn(.13,8,l,p,4,-e/2-7,{parent:n}),ze(.12,.12,2.2,l,p,7.6,-e/2-7,{parent:n});const u=new za({color:1381658});for(const p of[-.9,.9]){const x=[];for(let _=-un;_<=un*3;_+=5){const v=(_%45+45)%45/45;x.push(new I(_,7.6-Math.sin(v*Math.PI)*.7,-e/2-7+p))}n.add(new ka(new xt().setFromPoints(x),u))}const h=160,f=new Fi(new Wa(.6,0),pe(4016684,1),h*4),d=new Oe;for(let p=0;p<h;p++){const x=rt()<.5?-1:1,_=x*(e/2+3+rt()*160),v=.4+rt()*1.3,R=rt()*un;for(let T=0;T<4;T++)d.makeScale(v,v*.7,v).setPosition(R+(T-1)*un,.1,_),f.setMatrixAt(p*4+T,d)}n.add(f);const g=pe(2760742,1);for(let p=0;p<16;p++){const x=80+rt()*220,_=25+rt()*50,v=-1500+p*190+rt()*80,R=(p%2?-1:1)*(700+rt()*300),T=new jt(x*.42,x*.55,_,7),A=new Pe(T,g);A.position.set(v,_/2-1,R),A.scale.z=.5,a.add(A)}const M=new Pe(new Mr(26,32),new Ot({color:16051408,fog:!1}));M.position.set(900,120,-1300),M.lookAt(0,0,0),a.add(M);const m=p=>{n.position.x=Math.floor(p/un)*un,a.position.x=p*.97};return{scene:i,H:t,lights:()=>{},smoke:tp(i,t),half:e/2,follow:m}}function tp(i,e){const t=Bt(64,64,(r,o,a)=>{const c=r.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(255,255,255,.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=c,r.fillRect(0,0,o,a)}),n=[];return r=>{for(;n.length<r.length;){const o=new wd(new vu({map:t,transparent:!0,depthWrite:!1}));i.add(o),n.push(o)}n.forEach((o,a)=>{const c=r[a];if(o.visible=!!c&&c.life>.1,!o.visible)return;const l=c.r/9*1.6+.4;o.position.set(c.x,e+.3+c.y/9,c.lane?-Jn:Jn),o.scale.setScalar(l*2),o.material.color.setHex(c.r>3?3355443:14540253),o.material.opacity=Math.min(1,c.life)*.75})}}const PM=.0088/6,LM=4.2,IM=9.81;let xs=0;function DM(i,e,t){const n=(i.right?1:0)-(i.left?1:0);n===0?xs-=Math.sign(xs)*Math.min(Math.abs(xs),t*Ie.KEY_STEER_RAMP*1.6):xs=Math.max(-1,Math.min(1,xs+n*t*Ie.KEY_STEER_RAMP));let s=e.steer;s=Math.abs(s)<Ie.DEAD_ZONE?0:Math.sign(s)*((Math.abs(s)-Ie.DEAD_ZONE)/(1-Ie.DEAD_ZONE))**Ie.STEER_EXPO;const r=Math.abs(s)>Math.abs(xs)?s:xs,o=a=>a<Ie.TRIGGER_DEAD?0:(a-Ie.TRIGGER_DEAD)/(1-Ie.TRIGGER_DEAD);return{thr:Math.max(i.thr?1:0,o(e.thr)),brk:Math.max(i.brk?1:0,o(e.brk)),steer:r}}function np(i,e){const t=e.mods||[],n=Ie.GRIP_BASE+Ie.GRIP_PER_MU*(i.mu-.8),s=t.includes("low")?Ie.LOW_GRIP:0,r=Math.pow(1500/i.mass,Ie.MASS_EFFECT);return{grip:(n+s)*IM,agility:r}}function NM(i,e,t,n,s,r,o,a){const c=i.ch||(i.ch=np(e.sp,i.car||{})),l=e.v,u=l/60,h=l*l*Math.abs(t.curve)*PM,f=Math.min(c.grip,Math.abs(o)+r*Ie.BRAKE_DECEL),d=Math.sqrt(Math.max(0,c.grip*c.grip-f*f)),g=(1+Ie.BRAKE_TURN_IN*r)*c.agility,M=Ie.STEER_RATE*Math.max(.3,u)*Math.min(1,l/6)/(1+l/Ie.STEER_FADE_SPEED)*g*Math.min(1,d/(c.grip*.5)),m=Math.sign(t.curve)*Math.min(h,d)*Ie.DRIFT,p=Math.max(0,h-d);i.vy=(i.vy||0)+(Math.sign(t.curve)*p*Ie.SLIDE_GAIN-(i.vy||0)*Ie.SLIDE_DAMP)*a;const x=n*M-m-i.vy;i.px+=x/LM*a,e.v=Math.max(0,e.v-p*Ie.SLIDE_SCRUB*a);const _=Math.sign(t.curve)*Math.min(h,d)+(x-(i.vLat||0))/Math.max(a,.001)*.25;i.vLat=x,i.latA=(i.latA||0)+(_-(i.latA||0))*Math.min(1,a*6);const v=(p>.4||Math.abs(i.vy)>1.2)&&l>12,R=Math.abs(i.px),T=t.cliff&&Math.sign(i.px)===t.cliff;i.verge=R>1.13?T?"gravel":"grass":R>1?"kerb":null,(i.verge==="gravel"||i.verge==="grass")&&(e.v=Math.max(0,e.v-e.v*Ie.VERGE_DRAG*a));const A=T&&R>Ie.CLIFF_EDGE;return i.px=Math.max(-2.6,Math.min(2.6,i.px)),{sliding:v,crash:A}}const UM=(i,e,t)=>{i.v=Math.max(0,i.v-Ie.BRAKE_DECEL*e*t)};function FM(i,e,t,n){if(!i.launched||i.done&&i.v<.5)return;i.tsDir===void 0&&(i.tsDir=Math.random()<.5?-1:1,i.dz=i.dz||0,i.yaw=0,i.tsGear=0),i.gear!==i.tsGear&&(i.tsGear=i.gear,Math.random()<.35&&(i.tsDir=-i.tsDir));const s=i.sp,r=Math.max(0,Math.min(1,(s.hp/(s.mass/1e3)-60)/150)),o=i.shiftT>0?0:Ie.TORQUE_STEER*r*(i.spin?1:Ie.TS_GRIP)*(t?1:0)*i.tsDir,a=-e*Ie.DRAG_STEER/(1+i.v/30)*Math.min(1,i.v/4);i.yaw+=(o+a-i.yaw*Ie.YAW_SELF)*n,i.dz+=-i.v*Math.sin(i.yaw)*n}const OM=(i,e=.6,t=0)=>Math.max(-1,Math.min(1,(i.yaw||0)*(8+10*e)-((i.dz||0)-t)*(.8+e)));function BM(i,e,t){const n=2.4+(i.dz||0),s=-2.4+(e.dz||0),r=n-s,o=i.x-e.x;if(Math.abs(r)>=1.9||Math.abs(o)>=4.6)return null;if(Math.abs(o)>=2.5){const[l,u]=o<0?[i,e]:[e,i];return l.v=Math.min(l.v,u.v*.95),l.x=Math.min(l.x,u.x-4.6),"rear"}const a=r>=0?1:-1,c=Math.min((1.9-Math.abs(r))/2,.15);return i.dz=(i.dz||0)+a*c,e.dz=(e.dz||0)-a*c,i.yaw=(i.yaw||0)-a*.02,e.yaw=(e.yaw||0)+a*.02,i.v*=1-.3*t,e.v*=1-.3*t,"side"}function zM(i,e,t,n=1){const s=n*2.4+i.dz,r=e==="mexico",o=r?2.85:3.95;if(Math.abs(s)>o){const a=Math.sign(s);return r?(i.v=Math.max(0,i.v-i.v*Ie.DIRT_DRAG*t),Math.abs(s)>o+2.5&&(i.dz=a*(o+2.5)-n*2.4,i.yaw=a>0?Math.max(i.yaw,0):Math.min(i.yaw,0)),"dirt"):(i.dz=a*o-n*2.4,i.yaw=a*Math.abs(i.yaw)*.5+a*.01,i.v=Math.max(0,i.v-i.v*Ie.WALL_DRAG*t),"wall")}return!r&&s*n<.95?"centre":null}window.HANDLING={input:DM,character:np,lateral:NM,brake:UM,dragLateral:FM,aiSteer:OM,dragEdge:zM,dragContact:BM};const Vu="pink-slip-summer-3d-tuning",ip={...Ie};try{const i=JSON.parse(localStorage.getItem(Vu)||"{}");for(const e in i)e in Ra&&(Ie[e]=i[e])}catch{}const kM=()=>{const i={};for(const e in Ra)Ie[e]!==ip[e]&&(i[e]=Ie[e]);try{localStorage.setItem(Vu,JSON.stringify(i))}catch{}};let Qt=null;function GM(){Qt=document.createElement("aside"),Qt.id="tuning",Qt.style.cssText="position:fixed;top:8px;right:8px;z-index:50;width:320px;max-height:calc(100vh - 16px);overflow:auto;background:#000c;color:#eee;font:12px/1.3 ui-monospace,monospace;padding:8px 10px;border:1px solid #888";const i=Object.entries(Ra).map(([e,[t,n,s]])=>`<label style="display:grid;grid-template-columns:118px 1fr 44px;gap:6px;align-items:center;margin:2px 0">${e}<input type="range" min="${t}" max="${n}" step="${s}" value="${Ie[e]}" data-k="${e}"><output>${Ie[e]}</output></label>`).join("");Qt.innerHTML=`<b>Tuning (T to close)</b><p style="margin:4px 0;color:#aaa">Live while you drive. Comments in src/race3d/tuning.js say what each does.</p>${i}
    <div style="display:flex;gap:6px;margin-top:6px"><button type="button" data-t="copy">Copy values</button><button type="button" data-t="reset">Reset</button></div>`,Qt.addEventListener("input",e=>{const t=e.target.dataset.k;t&&(Ie[t]=+e.target.value,e.target.nextElementSibling.value=e.target.value,kM())}),Qt.addEventListener("click",async e=>{e.stopPropagation();const t=e.target.dataset.t;if(t){if(t==="copy"){const n={};for(const r in Ra)n[r]=Ie[r];const s=JSON.stringify(n,null,1);try{await navigator.clipboard.writeText(s),e.target.textContent="Copied"}catch{prompt("Copy these values:",s)}window.__tuningCopied=s}if(t==="reset"){Object.assign(Ie,ip);try{localStorage.removeItem(Vu)}catch{}Qt.remove(),Qt=null,Wu()}}}),Qt.addEventListener("keydown",e=>{e.code!=="KeyT"&&e.stopPropagation()}),document.body.append(Qt)}function Wu(){if(Qt&&Qt.isConnected){Qt.remove();return}Qt?document.body.append(Qt):GM()}const HM=()=>{const i=document.activeElement;return!!i&&(i.tagName==="TEXTAREA"||i.tagName==="INPUT"&&i.type!=="range")};addEventListener("keydown",i=>{i.code==="KeyT"&&!i.repeat&&!HM()&&Wu()});window.TUNINGPANEL={toggle:Wu,get open(){return!!(Qt&&Qt.isConnected)}};let co=null;const sp="pink-slip-summer-3d-view",pi={RACE:()=>typeof RACE<"u"?RACE:null,S:()=>typeof S<"u"?S:null};let Kt=null,Gn=null,Ge=null,Wc=null,kf=null,Xc=null,Hn=null,Gf=null;const zt={},xn={},ea={};function VM(){Kt=new Ou({antialias:!0,powerPreference:"high-performance"}),Kt.setPixelRatio(Math.min(devicePixelRatio,2)),Kt.toneMapping=Fa,Kt.localClippingEnabled=!0,Kt.domElement.className="r3d",Gn=new os,Gn.background=new Ee(Hf.haze),Gn.fog=new fo(Hf.haze,250,1400),Ge=new Yt(Ie.FOV,16/9,.3,4e3),co=h1(Kt,Gn),window.__world=co}const Hf={haze:11827306};function rp(i){if(Gf!==i){for(const e of[Wc,kf,Xc])e&&e.userData.dispose&&(Gn.remove(e),e.userData.dispose());Hn=jy(i);{const e=co.build(Hn);Wc=e.road,Xc=e.ridges,kf=null}if(Gn.add(Wc,Xc),Gf=i,!Zi){const e=new $e;Zi={g:e,lights:ep(e,0,pe(12105912,.35))},e.userData.dispose=()=>{}}mi(Hn,4,$n*1.18,zt),mi(Hn,5,$n*1.18,xn),Zi.g.scale.setScalar(1.6),Zi.g.position.set(zt.x,zt.y,zt.z),Zi.g.rotation.y=Math.atan2(-(xn.z-zt.z),xn.x-zt.x),Gn.add(Zi.g)}}let Zi=null;function Xu(i,e){const t=Kt.domElement,n=Kt.getPixelRatio();(t.width!==Math.round(i*n)||t.height!==Math.round(e*n))&&Kt.setSize(i,e,!1)}function Ss(i,e,t,n=.5){if(Ge.aspect=i/e,n===.5)Ge.fov=t,Ge.clearViewOffset();else{const s=(1-n)*e;Ge.fov=t*2*s/e,Ge.setViewOffset(i,2*s,0,s-n*e,i,e)}Ge.updateProjectionMatrix()}function WM(i,e,t,n){mi(Hn,i,e,zt),mi(Hn,i+n,e,xn),Ge.position.set(zt.x,zt.y+t,zt.z),Ge.lookAt(xn.x,xn.y+t*.8,xn.z)}let ke=null;function Vf(i,e=0,t=!1){const n=xo(i),s=ns(n.model,{...n,lights:e}),{L:r,W:o}=s.userData,a=new $e,c=new $e;c.position.set(r/2,.45,0),s.position.set(-r/2,-.45,0),c.add(s),a.add(c);const l=XM(s,r),u=zf[n.model]||wM,h=new I(u.eye[0]*r,u.eye[1],u.eye[2]*o);let f=null,d=null,g=null;if(u.dashFrom&&ws(u.dashFrom)){const _=ns(u.dashFrom,{...n,lights:0,mods:[]}),v=zf[u.dashFrom],R=_.userData.L,T=_.userData.W,A=new I(v.eye[0]*R,v.eye[1],v.eye[2]*T),w=TM,b=Math.min(T,o)/2-w.side;_.position.sub(A).add(h),s.add(_),g=_,d=[[1,0,0,-(h.x+w.x0)],[-1,0,0,h.x+w.x1],[0,1,0,-(h.y+w.y0)],[0,-1,0,h.y+w.y1],[0,0,1,b],[0,0,-1,b]].map(([E,L,C,N])=>new Pi(new I(E,L,C),N)),f=d.map(E=>E.clone());const y=E=>{const L=E.clone();return L.clippingPlanes=f,L};_.traverse(E=>{E.isMesh&&(E.material=Array.isArray(E.material)?E.material.map(y):y(E.material))})}const M=new Pe(new ht(r*1.12,o*1.35),new Ot({map:Za,transparent:!0,depthWrite:!1,opacity:.85}));M.rotation.x=-Math.PI/2,M.position.set(r/2,.03,0),a.add(M),s.traverse(_=>{_.isMesh&&(_.castShadow=!0)});const m=new Set;a.traverse(_=>{var v;if(_.isMesh)for(const R of[].concat(_.material))(R.transparent&&R.opacity>.5||/glass|window|windshield|screen/i.test(R.name||""))&&(R.transparent=!0,(v=R.userData).op??(v.op=R.opacity),m.add(R))}),e&&YM(s,r,o);const p=t?AM[g?u.dashFrom:n.model]:null,x=p?KM(g||s,s,h,p):null;return a.userData={L:r,W:o,eye:h,planes:f,local:d,glass:[...m],body:c,model:s,wheels:l,steering:x,roll:0,lean:0,pitch:0,prevV:null},a}function qc(i,e,t,n=0,s=0,r=!0){const o=i.userData,{L:a}=o,c=e-(o.lastS??e);!r||o.lastS===void 0||c<-5||c>50?o.slope=0:c>.02&&(o.slope+=(Math.max(-.22,Math.min(.22,(t-o.lastSide)/c*Ie.NOSE))-o.slope)*Math.min(1,c/7)),o.lastS=e,o.lastSide=t;const l=(o.slope||0)*a/2;mi(Hn,e-a/2,t-l,zt),mi(Hn,e+a/2,t+l,xn);const u=xn.x-zt.x,h=xn.z-zt.z,f=Math.hypot(u,h);i.position.set(zt.x,zt.y-s,zt.z),i.rotation.set(n,Math.atan2(-h,u),Math.atan2(xn.y-zt.y,f),"YZX"),eu(i)}function XM(i,e){const t=[],n=new an,s=new I,r=new I,o=new Oe;i.updateMatrixWorld(!0);const a=[];i.traverse(c=>{c.isMesh&&/(^|\|)W_/.test((c.name||"")+"|"+(c.parent&&c.parent.name||""))&&a.push(c)});for(const c of a){if(c.geometry.boundingBox||c.geometry.computeBoundingBox(),n.copy(c.geometry.boundingBox).applyMatrix4(c.matrix),n.getCenter(s),n.getSize(r),r.x>1.3||r.y>1.3)continue;const l=new $e;l.position.copy(s),c.parent.add(l),o.makeTranslation(-s.x,-s.y,-s.z).multiply(c.matrix),o.decompose(c.position,c.quaternion,c.scale),l.add(c),t.push({pivot:l,r:Math.max(.2,r.y/2),front:s.x>e/2&&r.z<.9})}return t}const qM=(()=>{const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,250,230,1)"),t.addColorStop(.25,"rgba(255,236,190,.55)"),t.addColorStop(1,"rgba(255,230,180,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ha(i)})();function YM(i,e,t){for(const n of[-1,1]){const s=e*.975,r=Ie.LAMP_HEIGHT,o=n*t*.33,a=new Du(16773590,Ie.HEADLIGHT,140,.34,.6,1.4);a.position.set(s,r,o),a.target.position.set(s+45,.15,o*1.4),i.add(a,a.target);const c=new wd(new vu({map:qM,color:16773328,transparent:!0,depthWrite:!1,blending:ya}));c.position.set(s+.05,r,o),c.scale.setScalar(.7),i.add(c)}}function eu(i){const e=i.userData;e.planes&&(i.updateMatrixWorld(!0),e.local.forEach((t,n)=>e.planes[n].copy(t).applyMatrix4(e.model.matrixWorld)))}function Pa(i,e,t){const n=.45/(1+(i.userData.prevV||0)/12);for(const r of i.userData.wheels)r.pivot.rotation.set(0,r.front?-t*n:0,-e/r.r,"YZX");const s=i.userData.steering;s&&s.pivot.quaternion.setFromAxisAngle(s.axis,-t*Ie.WHEEL_TURN)}function KM(i,e,t,n){e.updateMatrixWorld(!0);const s=new I(t.x+n.c[0],t.y+n.c[1],t.z+n.c[2]),r=new I(-Math.cos(n.tilt),Math.sin(n.tilt),0),o=new $e;o.position.copy(s),e.add(o),o.updateMatrixWorld(!0);const a=new Oe().copy(e.matrixWorld).invert(),c=new Oe().copy(o.matrixWorld).invert(),l=new I,u=new I,h=[];i.traverse(d=>{d.isMesh&&d.geometry.attributes.position&&h.push(d)});let f=0;for(const d of h){const g=new Oe().multiplyMatrices(a,d.matrixWorld),M=d.geometry.attributes.position,m=M.count,p=new Uint8Array(m);for(let N=0;N<m;N++){l.fromBufferAttribute(M,N).applyMatrix4(g),u.subVectors(l,s);const z=u.dot(r),B=u.addScaledVector(r,-z).length();p[N]=z>-.09&&z<.06&&B<n.r+.045||B<.05&&z>-.35&&z<=0?1:0}const x=d.geometry,_=x.index?x.index.array:null,v=_?_.length:m,R=N=>_?_[N]:N,T=x.groups.length?x.groups:[{start:0,count:v,materialIndex:0}],A=[],w=[],b=[],y=[];for(const N of T){const z=A.length,B=w.length;for(let V=N.start;V<Math.min(N.start+N.count,v);V+=3){const U=[R(V),R(V+1),R(V+2)];(p[U[0]]&&p[U[1]]&&p[U[2]]?w:A).push(...U)}b.push({start:z,count:A.length-z,materialIndex:N.materialIndex}),y.push({start:B,count:w.length-B,materialIndex:N.materialIndex})}if(!w.length)continue;f+=w.length/3;const E=x.clone(),L=x.clone();E.setIndex(A),L.setIndex(w),E.clearGroups(),L.clearGroups(),x.groups.length&&(b.forEach(N=>E.addGroup(N.start,N.count,N.materialIndex)),y.forEach(N=>L.addGroup(N.start,N.count,N.materialIndex))),d.geometry=E;const C=new Pe(L,d.material);new Oe().multiplyMatrices(c,d.matrixWorld).decompose(C.position,C.quaternion,C.scale),C.castShadow=d.castShadow,o.add(C)}return f?{pivot:o,axis:r,tris:f,top:new I(Math.sin(n.tilt),Math.cos(n.tilt),0).multiplyScalar(n.r)}:null}function La(i,e,t,n){const s=i.userData,r=s.prevV===null||n<=0?0:(e-s.prevV)/n;s.prevV=e,s.acc=(s.acc||0)+(r-(s.acc||0))*Math.min(1,n*5);const o=Math.min(1,n*6);s.lean+=(Math.max(-.07,Math.min(.07,-t*Ie.LEAN))-s.lean)*o,s.pitch+=(Math.max(-.05,Math.min(.05,s.acc*Ie.DIVE))-s.pitch)*o,s.body.rotation.set(s.lean,0,s.pitch,"YZX")}let Yc=0;const op=()=>{const i=performance.now(),e=Yc?Math.min(.1,(i-Yc)/1e3):0;return Yc=i,e};function _a(i,e){for(const t of i.userData.glass)t.opacity=e==="inside"?.12:t.userData.op}function ap(i,e,t=0){const n=pi.S();return ke&&ke.R===i?!0:!n||!n.car||!ws(Ts(n.car.body))||i.opp&&!ws(Ts(i.opp.car.body))?!1:(ke&&ke.sc.remove(ke.me,...ke.them?[ke.them]:[]),ke={R:i,sc:e,me:Vf(n.car,t,!0),them:i.opp?Vf(i.opp.car,t):null,crashCam:null,v0:null},e.add(ke.me,...ke.them?[ke.them]:[]),!0)}const cp=i=>i==="mountain"?["chase","driver"]:["side","chase","driver"],jM={side:"TV camera",chase:"Chase camera",driver:"Driver's seat"},lp=()=>{const i=pi.RACE();return i?i.loc:"mountain"},$a=(i=lp())=>{let e="chase";try{e=localStorage.getItem(sp)||(i==="mountain"?"chase":"side")}catch{}const t=cp(i);return t.includes(e)?e:t[0]},qu=()=>{const i=cp(lp());return i[(i.indexOf($a())+1)%i.length]},up=()=>jM[qu()]+" (V)";function Yu(i){try{localStorage.setItem(sp,i)}catch{}const e=document.querySelector("#mView");e&&(e.textContent=up())}addEventListener("keydown",i=>{const e=pi.RACE(),t=pi.S();i.code==="KeyV"&&e&&t&&t.screen==="race"&&Yu(qu())});function hp(){const i=document.querySelector("#raceCanvas");if(!i)return null;if(i.parentElement.classList.contains("rwrap"))return i;const e=document.createElement("div");e.className="rwrap",i.replaceWith(e),e.append(Kt.domElement,i),i.classList.add("over3d");const t=document.querySelector("#race .pads");if(t&&!t.querySelector("#mView")){const n=document.createElement("button");n.id="mView",n.type="button",n.textContent=up(),n.addEventListener("click",s=>{s.stopPropagation(),Yu(qu()),n.blur()}),t.style.gridTemplateColumns=`repeat(${t.children.length+1},1fr)`,t.append(n)}return i}let Ia=!1,Ku=0;function fp(){requestAnimationFrame(fp);const i=pi.RACE(),e=pi.S();if(Ia=!1,!i||!e||e.screen!=="race")return;if(i.loc!=="mountain")return $M(i);if(!i.T)return;const t=hp();if(!t||(rp(i.T),!ap(i,Gn,1)))return;Ia=!0,Ku++;const n=t.clientWidth,s=t.clientHeight;Xu(n,s);const r=i.p,o=i.o,a=ke.me,c=ke.them,l=op();if(Zi&&Zi.lights(i.clock-i.green,!1),c.visible=i.mode!=="practice",qc(c,o.x,i.ox*$n),Pa(c,o.x,0),La(c,o.v,0,l),i.crash){const u=Math.min(i.crashT,2.2),h=Math.sign(i.px)||1,f=ke.v0??(ke.v0=Math.max(8,r.v)),d=Math.min(14,f*.35),g=i.px*$n+h*u*d,M=r.x+f*u*.45,m=Math.max(0,Math.abs(g)-$n*1.45)/d;qc(a,M,g,h*Math.min(m*2.6,Math.PI*1.5),4.9*m*m,!1),a.visible=!0,ke.crashCam||(mi(Hn,r.x-10,i.px*$n+h*3,ea),ke.crashCam=[ea.x,ea.y+7,ea.z]),Ss(n,s,Ie.CHASE_FOV),Ge.near=.3,Ge.updateProjectionMatrix(),_a(a,"outside"),Ge.position.set(...ke.crashCam),Ge.lookAt(a.position.x,a.position.y+.5,a.position.z)}else if(ke.crashCam=null,ke.v0=null,qc(a,r.x,i.px*$n),Pa(a,r.x,i.steerVis||0),La(a,r.v,i.latA||0,l),$a()==="driver"){a.visible=!0,Ss(n,s,Ie.DRIVER_FOV),Ge.near=.04,Ge.updateProjectionMatrix(),_a(a,"inside");const u=a.userData.eye,h=a.userData.model;a.updateMatrixWorld(!0),Ge.position.copy(h.localToWorld(u.clone())),Ge.lookAt(h.localToWorld(u.clone().add(new I(10,-.55,0))))}else a.visible=!0,Ss(n,s,Ie.CHASE_FOV),Ge.near=.3,Ge.updateProjectionMatrix(),_a(a,"outside"),mi(Hn,r.x-Ie.CHASE_BACK,i.px*$n*.8,zt),mi(Hn,r.x+Ie.CHASE_LOOK,i.px*$n*.9,xn),Ge.position.set(zt.x,zt.y+Ie.CHASE_UP,zt.z),Ge.lookAt(xn.x,xn.y+.9,xn.z);if(window.__cam){const u=window.__cam;Ge.clearViewOffset(),Ge.fov=u[6]||58,Ge.near=1,Ge.updateProjectionMatrix(),Ge.position.set(u[0],u[1],u[2]),Ge.lookAt(u[3],u[4],u[5])}window.__gl={renderer:Kt,scene:Gn,camera:Ge},co.frame(Ge,ke?pi.RACE()?pi.RACE().p.x:0:typeof window.__s=="number"?window.__s:0,Ie.DUSK_LIGHT),Kt.render(Gn,Ge)}const Wf={},ZM=new I;function $M(i){const e=hp();if(!e)return;const t=Wf[i.loc]||(Wf[i.loc]=RM(i.loc));if(!ap(i,t.scene,1))return;Ia=!0,Ku++;const n=e.clientWidth,s=e.clientHeight;Xu(n,s);const r=i.p,o=i.o,a=ke.me,c=ke.them,l=op(),u=(f,d,g)=>{const M=f.userData.L,m=d.yaw||0;f.rotation.set(0,m,0),f.position.set(d.x-M/2-Math.cos(m)*M/2,t.H,g+(d.dz||0)+Math.sin(m)*M/2)};u(a,r,Jn),Pa(a,r.x,i.steerVis||0),La(a,r.v,-(r.yaw||0)*r.v*2,l),eu(a),c&&(u(c,o,-Jn),Pa(c,o.x,0),La(c,o.v,0,l),eu(c)),t.lights(i.clock-i.green,i.foul),t.smoke(i.smoke),t.follow&&t.follow(r.x);const h=$a(i.loc);if(_a(a,h==="driver"?"inside":"outside"),h==="driver"){Ss(n,s,Ie.DRIVER_FOV),Ge.near=.04,Ge.updateProjectionMatrix();const f=a.userData.eye,d=a.userData.model;Ge.position.copy(d.localToWorld(f.clone())),Ge.lookAt(d.localToWorld(f.clone().add(ZM.set(10,-.45,0))))}else if(h==="chase"){Ss(n,s,Ie.CHASE_FOV),Ge.near=.3,Ge.updateProjectionMatrix();const f=Jn+(r.dz||0);ke.camZ=ke.camZ===void 0?f:ke.camZ+(f-ke.camZ)*Math.min(1,l*3),Ge.position.set(r.x-a.userData.L/2-Ie.CHASE_BACK*.75,t.H+Ie.CHASE_UP*.8,ke.camZ-Jn*.3),Ge.lookAt(r.x+Ie.CHASE_LOOK,t.H+.9,ke.camZ-Jn*.7)}else{Ss(n,s,Ie.SIDE_FOV),Ge.near=.3,Ge.updateProjectionMatrix();const d=(c&&Math.abs(o.x-r.x)<25?(r.x+o.x)/2:r.x)-3;Ge.position.set(d-4,t.H+Ie.SIDE_UP,Jn+Ie.SIDE_OUT),Ge.lookAt(d,t.H+.4,-Jn*.4)}Kt.render(t.scene,Ge)}window.RACE3D={get ready(){return Ia},get view(){return $a()},setView:Yu,get frames(){return Ku},probe:(i,e)=>{if(!ke)return null;const t=new hg;t.setFromCamera(new he(i*2-1,1-e*2),Ge);const n=t.intersectObject(ke.me,!0)[0];if(!n)return null;const s=ke.me.userData.model;s.updateMatrixWorld(!0);const r=s.worldToLocal(n.point.clone()),o=ke.me.userData.eye;return[r.x-o.x,r.y-o.y,r.z-o.z].map(a=>+a.toFixed(3))},where:()=>ke&&{me:ke.me.position.toArray(),aim:ke.me.userData.slope||0,meVisible:ke.me.visible,them:ke.them&&ke.them.position.toArray(),steerTris:ke.me.userData.steering?ke.me.userData.steering.tris:0,steerTop:(i=>i?+(i.pivot.localToWorld(i.top.clone()).z-i.pivot.localToWorld(new I).z).toFixed(3):null)(ke.me.userData.steering),steerAngle:ke.me.userData.steering?2*Math.acos(Math.min(1,Math.abs(ke.me.userData.steering.pivot.quaternion.w))):0,themVisible:!!(ke.them&&ke.them.visible),roll:ke.me.rotation.x,lean:ke.me.userData.lean,pitch:ke.me.userData.pitch,wheels:ke.me.userData.wheels.length,wheelAngle:ke.me.userData.wheels[0]?ke.me.userData.wheels[0].pivot.rotation.z:0}};function JM(){const i=buildTrack(MOUNTAIN_SEED);rp(i);const e=Kt.domElement;e.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;z-index:9999",document.body.append(e);const t=(Hn.n-2)*6,n={lap:0,frames:[],done:!1};window.__fly=n;let s=0,r=performance.now();(function o(a){requestAnimationFrame(o);const c=Math.min(.05,(a-r)/1e3);if(n.frames.push(a-r),r=a,s+=Ie.FLY_SPEED*c,s>t-60&&(s=0,n.lap++,n.done=!0),Xu(innerWidth,innerHeight),Ss(innerWidth,innerHeight,Ie.FOV),WM(s,0,Ie.FLY_HEIGHT,40),window.__cam){const l=window.__cam;Ge.clearViewOffset(),Ge.fov=l[6]||58,Ge.near=1,Ge.updateProjectionMatrix(),Ge.position.set(l[0],l[1],l[2]),Ge.lookAt(l[3],l[4],l[5])}window.__gl={renderer:Kt,scene:Gn,camera:Ge},co.frame(Ge,ke?pi.RACE()?pi.RACE().p.x:0:typeof window.__s=="number"?window.__s:0,Ie.DUSK_LIGHT),Kt.render(Gn,Ge)})(r)}try{VM()}catch(i){console.warn("3D race off:",i.message),delete window.RACE3D,Kt=null}Kt&&(new URLSearchParams(location.search).has("fly")?JM():requestAnimationFrame(fp));const QM=-16,fn={n:5,step:3.2,z0:QM+5,len:5.6,ang:Math.PI/4},ju=(i,e)=>[i*8.2,fn.z0+e*fn.step,i>0?fn.ang:Math.PI-fn.ang],Xf=[[-1,0],[1,0],[1,1],[-1,1],[1,2],[1,3]].map(([i,e])=>ju(i,e)),Kc=ju(-1,4),jc={z:4.6,park:-1.3,perPx:.075};function ta(i){const{L:e,W:t}=i.userData,n=new Pe(new ht(e*1.15,t*1.25),new Ot({map:Za,transparent:!0,depthWrite:!1,toneMapped:!1}));return n.rotation.x=-Math.PI/2,n.position.set(e/2,.005,0),i.add(n),i}function na(i,e,t,n){const s=new $e;return i.position.x=-i.userData.L/2,s.add(i),s.position.set(e,0,t),s.rotation.y=n,s}function eS(){const i=new os;Gu(i,11),Hu(132108,726068,2762832,1800),i.fog=new _u(725032,.007);const e=Bt(1024,1024,(_,v,R)=>{_.fillStyle="#2b2b2e",_.fillRect(0,0,v,R),ar(_,v,R,4e4,.35,["#1c1c1e","#3a3a3e","#141416"])},[3,3]);Mt(new ht(120,120),pe(16777215,.45,.05,{map:e}),0,0,-10,{rx:-Math.PI/2,cast:!1});const t=-16;ze(22,3.6,7,pe(15327952,.7),0,1.8,t),ze(23,.35,8,pe(14209212,.6),0,3.75,t);const n=Bt(2048,256,(_,v,R)=>{const T=_.createLinearGradient(0,0,0,R);T.addColorStop(0,"#f6dca8"),T.addColorStop(1,"#c98e4e"),_.fillStyle=T,_.fillRect(0,0,v,R),_.fillStyle="#9a3a2a",_.fillRect(0,R*.62,v,R*.38),_.fillStyle="#e8e2d4",_.fillRect(0,R*.6,v,10);for(let A=30;A<v;A+=70)_.fillStyle="#c62f22",_.beginPath(),_.ellipse(A,R*.78,18,7,0,0,7),_.fill(),_.fillStyle="#777",_.fillRect(A-2,R*.8,4,R*.2);_.fillStyle="rgba(40,25,20,.85)";for(let A=0;A<9;A++){const w=100+A*215+rt()*60,b=R*.34;_.beginPath(),_.arc(w,b,16,0,7),_.fill(),_.fillRect(w-22,b+14,44,R*.3)}_.fillStyle="#fff6e0";for(let A=60;A<v;A+=180)_.beginPath(),_.arc(A,10,8,0,7),_.fill()});ze(18,2,.05,new st({color:0,emissive:16777215,emissiveMap:n,emissiveIntensity:.85,roughness:.2}),0,1.6,t+3.52,{cast:!1});for(let _=-9;_<=9;_+=1.5)ze(.12,2.1,.12,pe(15327952,.6),_,1.6,t+3.56);const s=(_,v,R,T,A,w=0)=>Mt(new jt(.035,.035,A,8),new st({color:_,emissive:_,emissiveIntensity:6}),v,R,T,{rz:Math.PI/2,ry:w,cast:!1});s(3205375,0,3.95,t+4.02,23),s(16727968,0,3.55,t+4.02,23);const r=Bt(1024,64,(_,v,R)=>{for(let T=0;T<v;T+=64)_.fillStyle=T/64%2?"#f4efe2":"#b3221a",_.fillRect(T,0,64,R)},[6,1]);for(const _ of[-1,1]){const v=_*8.2,R=16,T=t+3.5+R/2;ze(6,.2,R,pe(15327952,.7),v,3.2,T);for(const A of[-1,1])Mt(new $t(.06,.45,R),pe(16777215,.5,0,{map:r}),v+A*3.02,3.05,T);Mt(new $t(6,.45,.06),pe(16777215,.5,0,{map:r}),v,3.05,T+R/2);for(let A=T-R/2+2;A<=T+R/2;A+=4)ze(.18,3.2,.18,pe(11739674,.5,.2),v+_*2.9,1.6,A),Li(.5,.7,.08,.02,pe(2236962,.4,.4),v+_*2.7,1.3,A+.2),ze(.42,.55,.01,new st({color:16773320,emissive:16767120,emissiveIntensity:.6}),v+_*2.7,1.3,A+.25,{cast:!1}),Mt(new ki(.09,12,8),new st({color:16773840,emissive:16769184,emissiveIntensity:9}),v,3.05,A,{cast:!1});Ms(16767392,9,v,2.9,T-3,14,_<0),Ms(16767392,9,v,2.9,T+4,14)}const o=-13,a=-4;ze(.4,9,.4,pe(11739674,.4,.3),o,4.5,a);const c=Bt(1024,320,(_,v,R)=>{_.fillStyle="#0b1a3a",_.fillRect(0,0,v,R),_.strokeStyle="#ff4fb0",_.lineWidth=10,_.strokeRect(14,14,v-28,R-28),_.font="bold 170px Georgia",_.textAlign="center",_.fillStyle="#7ff6ff",_.shadowColor="#30e8ff",_.shadowBlur=30,_.fillText("Starlite",v/2,190),_.shadowBlur=0,_.font="bold 56px Georgia",_.fillStyle="#ffd34a",_.fillText("DRIVE-IN · CAR-HOP",v/2,275)});Mt(new $t(5.6,1.75,.3),new st({color:16777215,map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:2.6}),o+1.6,7.6,a,{ry:.5});const l=new Ud;for(let _=0;_<10;_++){const v=Math.PI/2+_*Math.PI/5,R=_%2?.45:1.1;_?l.lineTo(Math.cos(v)*R,Math.sin(v)*R):l.moveTo(Math.cos(v)*R,Math.sin(v)*R)}Mt(new Au(l,{depth:.15,bevelEnabled:!1}),new st({color:16765770,emissive:16760864,emissiveIntensity:5}),o+.2,9.6,a,{ry:.5,cast:!1});const u=new rs(9348351,.5);u.position.set(-30,40,10),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-25,right:25,top:25,bottom:-25}),i.add(u),i.add(new qa(3820160,1051664,.5)),Ms(3205375,6,0,3.6,t+5,16),Ms(16732080,6,o+1.6,7,a+2,16);const h=new st({color:15525586,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}),f=(_,v,R,T,A=.11)=>{const w=new Pe(new ht(R,A),h);w.rotation.set(-Math.PI/2,0,T),w.position.set(_,.01,v),w.receiveShadow=!0,i.add(w)};for(const _ of[-1,1]){const[v,,R]=ju(_,0),T=Math.cos(R),A=-Math.sin(R);for(let w=0;w<=fn.n;w++){const b=fn.z0+(w-.5)*fn.step;f(v,b,fn.len,R)}f(v+T*fn.len*.5,fn.z0+(fn.n-1)*fn.step/2+A*fn.len*.5,fn.n*fn.step,Math.PI/2,.09)}const d=new Yt(55,320/200,.1,3e3);d.position.set(5.2,1.7,10.5),d.lookAt(-2.5,1.6,-6);const g=new $e;i.add(g),ws("police49")&&g.add(na(ta(ns("police49",{lights:0})),-14.5,1.5,1.2));let M="",m=null,p="";const x=_=>{const v=xo(_);return ws(v.model)?v:null};return{scene:i,camera:d,update(_){const v=typeof RIVALS<"u"?RIVALS:[],R=typeof curRival=="function"?curRival():null,T=typeof NV<"u"?NV:null,A=v.filter(L=>!R||L.name!==R.name).slice(0,Xf.length-1).map(L=>x(L.car)),w=_.car?x(_.car):null,b=JSON.stringify([A,w]);if(b!==M){M=b;for(const L of g.children.filter(C=>C.userData.parked))g.remove(L);if(A.forEach((L,C)=>{if(!L)return;const[N,z,B]=Xf[C],V=na(ta(ns(L.model,{...L,lights:C===0?1:0})),N,z,B);V.userData.parked=!0,g.add(V)}),w){const L=na(ta(ns(w.model,{...w,lights:1})),Kc[0],Kc[1],Kc[2]);L.userData.parked=!0,g.add(L)}}const y=R&&T&&T.phase!=="closed",E=y?JSON.stringify(x(R.car)):"";if(E!==p){p=E,m&&(g.remove(m),m=null);const L=y?x(R.car):null;L&&(m=na(ta(ns(L.model,{...L,lights:1})),0,jc.z,0),g.add(m))}return m&&(m.position.x=jc.park+(T.x-(typeof PARK_X<"u"?PARK_X:26))*jc.perPx),m}}}const tu=600,nu=248;let ui=null,ci=null,va=null,tr=null,qf=Promise.resolve();const Zc=new Map;function tS(){ui=new Ou({antialias:!0,preserveDrawingBuffer:!0}),ui.setPixelRatio(1),ui.setSize(tu,nu,!1),ui.toneMapping=Fa,ui.shadowMap.enabled=!0,ui.shadowMap.type=Ua,ci=new os;const i=document.createElement("canvas");i.width=4,i.height=256;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#3c4048"),t.addColorStop(.62,"#9aa0a8"),t.addColorStop(1,"#6b7078"),e.fillStyle=t,e.fillRect(0,0,4,256),ci.background=new Ha(i),ci.background.colorSpace=Ft;const n=new _r(ui);ci.environment=n.fromScene(new Bu,.04).texture,ci.environmentIntensity=.75,n.dispose();const s=new Pe(new ht(60,60),new Um({opacity:.35}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,ci.add(s);const r=new rs(16777215,2.2);r.position.set(3,8,5),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-5,right:5,top:5,bottom:-5}),ci.add(r);const o=new rs(13623551,1.2);o.position.set(-6,3,-5),ci.add(o),va=new Yt(24,tu/nu,.1,100),tr=new $e,ci.add(tr)}async function nS(i){ui||tS(),tr.clear();const e=ns(i.model,{...i,lights:0}),{L:t,W:n}=e.userData;e.position.x=-t/2,e.position.z=0,tr.add(e);const s=new Pe(new ht(t*1.15,n*1.25),new Ot({map:Za,transparent:!0,depthWrite:!1,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.y=.004,tr.add(s),tr.rotation.y=-.38;const r=t*1.12+.8;return va.position.set(t*.12,1.15,r),va.lookAt(0,.6,0),ui.render(ci,va),await createImageBitmap(ui.domElement)}function iS(i){const e=xo(i);if(!ws(e.model))return null;const t=JSON.stringify(e);if(Zc.has(t))return Zc.get(t);const n=qf=qf.then(()=>nS(e));return Zc.set(t,n),n}const Re={orange:new st({color:13127708,roughness:.45,metalness:.25}),blue:new st({color:2968966,roughness:.45,metalness:.25}),bflame:new st({color:4026296,roughness:.45,metalness:.25}),green:new st({color:3425338,roughness:.6,metalness:.2}),buick:new st({color:5073495,roughness:.5,metalness:.25}),alu:new st({color:9211014,roughness:.55,metalness:.75}),iron:new st({color:3880241,roughness:.85,metalness:.35}),rust:new st({color:5912102,roughness:.9,metalness:.2}),chrome:new st({color:15790320,roughness:.08,metalness:1}),black:new st({color:1315860,roughness:.6,metalness:.2}),steel:new st({color:9080208,roughness:.35,metalness:.9}),header:new st({color:10129286,roughness:.4,metalness:.9}),brass:new st({color:11569724,roughness:.35,metalness:.9})},Ut=Re,Ja=(i,e,t,n,s,r,o)=>{const a=new Pe(i,e);return a.position.set(t,n,s),o&&a.rotation.set(...o),a.castShadow=a.receiveShadow=!0,r.add(a),a},gt=(i,e,t,n,s,r,o,a,c)=>Ja(new $t(i,e,t),n,s,r,o,a,c),Zn=(i,e,t,n,s,r,o,a,c,l)=>Ja(new Qd(i,e,t,2,n),s,r,o,a,c,l),Tt=(i,e,t,n,s,r,o,a,c=24,l=i)=>Ja(new jt(l,i,e,c),t,n,s,r,o,a),sS=[Math.PI/2,0,0],lo=[0,0,Math.PI/2],Mn=(i,e)=>{const t=new $e;return t.name=i,e.add(t),t},$r=(i,e,t,n)=>Ja(new Pu(new Cd(i.map(s=>new I(...s))),24,e,10),t,0,0,0,n);function iu(i,e,t,n,s=[0,1,0]){const r=[],o=2*(t+n)*2;for(let a=0;a<i;a++){let c=(a+.5)/i*o,l,u;c<2*t?(l=-t+c,u=-n):(c-=2*t)<2*n?(l=t,u=-n+c):(c-=2*n)<2*t?(l=t-c,u=n):(c-=2*t,l=-t,u=n-c),r.push({p:new I(e[0]+l,e[1],e[2]+u),n:new I(...s)})}return r}const $c=(i,e,t,n)=>[[1,1],[1,-1],[-1,1],[-1,-1],[0,1],[0,-1]].slice(0,i).map(([s,r])=>({p:new I(e[0],e[1]+s*t,e[2]+r*n),n:new I(1,0,0)}));function Yf(i,e,t,n){for(const s of[-1,1])gt(.14,.025,.08,Re.black,e,t,s*n,i),gt(.05,.08,.05,Re.black,e,t-.05,s*(n-.02),i);return s=>Array.from({length:s},(r,o)=>({p:new I(e+(o&2?-.04:.04),t+.013,(o&1?-1:1)*n),n:new I(0,1,0)}))}const dp=3*Math.PI/180;function Jc(i,e,t,n,s){const r=Mn("damper",i);r.position.set(e,t,0),Tt(n,.05,Re.black,0,0,0,r,lo);const o=gt(.008,.03,.012,new Ot({color:16777215}),.027,n-.016,0,r);o.name="mark";for(let a=0;a<=12;a+=4){const c=a*dp;gt(.006,a?.018:.028,.006,Re.chrome,e+.01,t+Math.cos(c)*(n+.018),Math.sin(c)*(n+.018),i,[c,0,0])}gt(.01,.012,.12,Re.steel,e+.006,t+n+.034,.03,i),s.tune=new I(e+.03,t,0),s.damperR=n}const Qc=(i,e)=>{const t=Math.max(1,Math.round(e/i.length)),n=[];return i.forEach(s=>{for(let r=0;r<t;r++)n.push({p:new I(s[0]+(t===1?0:(r/(t-1)-.5)*.07),s[1]+.008,s[2]),n:new I(0,1,0)})}),n.slice(0,e)};function ia(i,e){gt(.11,.014,.075,Re.iron,i[0],i[1],i[2],e),Tt(.028,.3,Re.rust,i[0],i[1]-.16,i[2],e)}function pp(i){const e=typeof PARTS<"u"&&PARTS.carb.items.find(n=>n.id===i),t=e&&e.k||"1x2";return t==="fi"?{n:1,b:4,fi:!0,blower:!!(e&&e.blower)}:{n:+t[0],b:+t.slice(2),fi:!1,blower:!!(e&&e.blower)}}const rS=(i,e)=>i===3?[e,0,-e]:i===2?[e/2,-e/2]:[0];function Kf(i,e,t,n,s){const r=Mn("carb",s);r.position.set(e,t,n);const{n:o,b:a,fi:c,blower:l}=pp(i),u=o===3?.17:.26,h=rS(o,u),f=a===4,d=l?.2:0;if(r.userData.dy=d,l){Zn(.5,.17,.22,.03,Re.alu,0,.09,0,r);for(let m=0;m<7;m++)gt(.012,.15,.23,Re.alu,-.21+m*.07,.09,0,r);gt(.52,.02,.24,Re.alu,0,.005,0,r),Tt(.035,.12,Re.alu,.3,.1,0,r,lo),Tt(.07,.03,Re.chrome,.37,.1,0,r,lo),gt(.015,.36,.05,Re.black,.39,-.08,0,r),gt(.5,.012,.2,Re.alu,0,.185,0,r)}const g=Mn("carbs",r);g.position.y=d;const M=Mn("cleaner",g);if(c){gt(.3,.06,.2,Re.alu,0,.04+d,0,r);for(let m=0;m<8;m++)Tt(.022,.09,Re.chrome,(m%4-1.5)*.07,.11+d,(m<4?1:-1)*.05,r,null,16,.03);return gt(.32,.012,.22,Re.iron,0,.004+d,0,r),r.userData.xs=[0],r.userData.w=.15,r}for(const m of h){gt(a===1?.08:o>1&&!f?.09:.11,.07,f?.13:.1,Re.alu,m,.035,0,g);const p=f?o>1?.12:.16:o>1?.075:a===2?.13:.1,x=f||o>1;Tt(p,.07,x?Re.chrome:Re.black,m,.11,0,M,null,32),Tt(p*.95,.01,x?Re.chrome:Re.black,m,.15,0,M,null,32,p*.7),Tt(.012,.03,Re.chrome,m,.165,0,M);for(let _=0;_<Math.min(a,2);_++)Tt(a===1?.026:.022,.012,Re.black,m,.076,(_-(a===1?0:.5))*.05,g);gt(o>1?.15:.19,.012,.21,Re.iron,m,.004+d,0,r)}return r.userData.xs=h,r.userData.w=o>1?.06:.075,r}const jf=(i,e,t=0)=>n=>{const s=i.userData.xs,r=i.userData.w,o=Math.ceil(n/s.length),a=i.userData.dy||0;return s.flatMap(c=>iu(o,[c,e+a,t],r,.085)).slice(0,n)},oS=(i,e,t,n)=>{const s=Math.ceil(i/2);return[-1,1].flatMap(r=>Array.from({length:s},(o,a)=>({p:new I(s===1?0:(a/(s-1)-.5)*e,t,r*n),n:new I(0,1,0)}))).slice(0,i)};function aS(i,e,t,n,s){const r=Mn("carb",n),{n:o,b:a}=pp(i),c=o===3?[e*.3,0,-e*.3]:o===2?[e*.2,-e*.2]:[0],l=.28,u=.45,h=t&&o===3&&a===1,f=a===4,d=h?.065:f?.13:o>1?.085:a===2?.11:.095,g=Mn("carbs",r);for(const m of c){gt(.07,.05,.12,Re.alu,m,u,.2,r),gt(.13,.012,.1,Re.iron,m,u+.03,l,r),Zn(f?.11:.08,.1,f?.11:.08,.01,Re.brass,m,u+.085,l,g),Tt(.012,.06,Re.steel,m+.05,u+.1,l+.03,g,lo);const p=Mn("cleaner",g);if(h){const x=new $e;x.position.set(m,u+.15,l+.06),x.rotation.x=.85,p.add(x),Tt(d,.05,Re.chrome,0,0,0,x,null,32),Tt(d*1.02,.03,Re.steel,0,-.035,0,x,null,32),Tt(d*.25,.012,Re.chrome,0,.03,0,x,null,24)}else Tt(d,.06,f?Re.chrome:Re.black,m,u+.175,l,p,null,32),Tt(d*.95,.01,f?Re.chrome:Re.black,m,u+.21,l,p,null,32,d*.7),Tt(.012,.03,Re.chrome,m,u+.225,l,p);Tt(.022,.012,Re.black,m,u+.14,l,g)}s.carb=new I(0,u+.1,l),s.carbs=s.carb,r.userData.intake=m=>Array.from({length:m},(p,x)=>{const _=c[x%o],v=Math.floor(x/o)%2?-1:1;return{p:new I(_+v*.045,u+.026,.17),n:new I(0,1,0)}});const M=[[1,1],[-1,-1],[1,-1],[-1,1]];return m=>Array.from({length:m},(p,x)=>{const _=c[x%o],[v,R]=M[Math.floor(x/o)%4];return{p:new I(_+v*.055,u+.037,l+R*.04),n:new I(0,1,0)}})}const cS=i=>{const e=typeof PARTS<"u"&&PARTS.heads&&PARTS.heads.items.find(t=>t.id===i);return e&&e.k||""},sa=(i,e,t,n,s,r=.085)=>Array.from({length:i},(o,a)=>{const c=i===1?0:(a/(i-1)-.5)*e*.8,l=a%2?-1:1;return{p:new I(t[0]+c,t[1]+n[1]*l*r,t[2]+n[2]*l*r),n:new I(...s).normalize()}}),el=i=>{const e=typeof PARTS<"u"&&PARTS.exh.items.find(t=>t.id===i);return e&&e.k||"cast"};function lS(i,{rear:e=!1}={}){const t=i.engine,n=new $e;n.userData.anchors={},n.userData.spots={};const s=t==="b263",r=["i6","f144","b235","f226"].includes(t)||s,o=t==="f226",a=t==="flat"||t==="m255"||t==="m296",c=t==="t335",l=el(i.exh)==="hdr",u=["f352","f390","v396","v427"].includes(t),h=["f352","f390","v427"].includes(t);n.name=s?"I8":r?"I6":a?"FLAT":c?"F6":"V8";const f=c?Re.alu:a||o?Re.green:s?Re.buick:t==="b235"?Re.bflame:h?Re.blue:Re.orange,d=u?1.1:1,g=Mn("engine",n),M=Mn("exh",n),m=Mn("cam",n),p=Mn("tune",n),x=Mn("heads",n),_=Mn("rocker",x),v=cS(i.heads),R=v==="alu"||v==="ohv"?Re.alu:f,T=E=>v==="ohv"||v==="port"?Re.chrome:E,A=n.userData.anchors,w=n.userData.spots;let b;if(r){const E=t==="f144"?.62:s?1:.78,L=s?8:6;Zn(E,.34,.26,.02,f,0,.27,0,g),o?(Zn(E*.96,.06,.22,.015,R,0,.47,0,x),A.heads=N=>sa(N,E,[0,.5,0],[0,0,1],[0,1,0])):(Zn(E*.96,.1,.22,.02,R,0,.49,0,x),Zn(E*.9,.07,.15,.03,t==="b235"?Re.chrome:T(f),0,.575,0,_),A.heads=N=>sa(N,E,[0,.54,0],[0,0,1],[0,1,0],.092)),w.heads=new I(0,.54,0),gt(E*.85,.08,.14,Re.black,0,.06,0,g),gt(E*.7,.05,.07,Re.iron,0,.45,.16,g);const C=[-E*.45,.3,.26];if(l)for(let N=0;N<L;N++){const z=-E*.4+.07+N*E*.75/(L-1);$r([[z,.39,.14],[z,.37,.2],[z*.4+C[0]*.6,.34,.23],[C[0],C[1]+.01,C[2]]],.018,Re.header,M)}else{gt(E*.75,.06,.06,Re.rust,0,.37,.2,M);for(let N=0;N<L;N++)gt(.05,.05,.06,Re.rust,-E*.4+.07+N*E*.75/(L-1),.39,.15,M);Tt(.03,.07,Re.rust,C[0],.335,C[2],M),el(i.exh)==="split"&&(Tt(.03,.07,Re.rust,E*.3,.335,.26,M),ia([E*.3,.3,.26],M))}ia(C,M),w.exh=new I(C[0],C[1],C[2]),A.exh=N=>Qc(!l&&el(i.exh)==="split"?[C,[E*.3,.3,.26]]:[C],N),A.carbs=aS(i.carb,E,t==="b235",n,w),A.carb=n.getObjectByName("carb").userData.intake,A.engine=Yf(g,E*.38,.16,.19),gt(.04,.2,.2,f,E/2+.02,.28,0,m),A.cam=N=>$c(N,[E/2+.045,.28,0],.075,.085),w.cam=new I(E/2+.05,.28,0),Jc(p,E/2+.07,.13,.08,w),Tt(.03,.16,Re.black,-.1,.56,-.17,p),Tt(.045,.06,Re.black,-.1,.66,-.17,p),b=.73,w.front=E/2}else if(c){Zn(.6,.24,.3,.02,f,0,.2,0,g);for(const C of[-1,1]){for(let N=0;N<3;N++)Tt(.065,.2,f,-.18+N*.18,.22,C*.25,g,sS);gt(.55,.12,.05,R,0,.22,C*.37,x)}A.heads=C=>Array.from({length:C},(N,z)=>({p:new I(-.24+z*.48/Math.max(1,C-1),.283,.37),n:new I(0,1,0)})),w.heads=new I(0,.28,.3);const E=[[-.2,.22,.44],[-.2,.22,-.44]];for(const C of E)gt(.5,.06,.06,Re.rust,0,.3,Math.sign(C[2])*.42,M),ia(C,M);w.exh=new I(-.2,.22,0),A.exh=C=>Qc(E,C);const L=Kf(i.carb,0,.32,0,n);w.carb=new I(0,.42,0),w.carbs=w.carb.clone().setY(.42+L.userData.dy),A.carbs=jf(L,.325),A.carb=C=>iu(C,[0,.326,0],.17,.12),A.engine=C=>iu(C,[0,.08,0],.26,.12),gt(.04,.16,.18,f,.32,.2,0,m),A.cam=C=>$c(C,[.345,.2,0],.06,.075),w.cam=new I(.35,.2,0),Jc(p,.36,.1,.07,w),Tt(.03,.12,Re.black,.2,.38,.1,p),b=.5,w.front=.32}else{const E=.62*d,L=.24*d;Zn(E,.3*d,L*1.6,.02,f,0,.25*d,0,g),gt(E*.9,.08,L*1.1,Re.black,0,.05,0,g);for(const U of[-1,1]){a&&v!=="ohv"?Zn(E*.96,.05,.22,.015,R,0,.42*d,U*.13,x,[U*.12,0,0]):(Zn(E*.95,.12,.2,.02,R,0,.44*d,U*.2*d,x,[-U*.78,0,0]),Zn(E*.9,.06,.12,.025,i.cam==="race"||["v327","v427"].includes(t)?Re.chrome:T(f),0,.5*d,U*.26*d,_,[-U*.78,0,0]));const k=[-E*.58,.2*d,U*.48*d];if(l)for(let G=0;G<4;G++){const j=-E*.35+G*E*.23;$r([[j,.34*d,U*.34*d],[j,.3*d,U*.44*d],[j*.4+k[0]*.6,.24*d,U*.45*d],[k[0],k[1]+.01,k[2]]],.02,Re.header,M)}else{gt(E*.8,.06,.06,Re.rust,0,.32*d,U*.35*d,M);for(let G=0;G<4;G++)gt(.05,.05,.06,Re.rust,-E*.3+G*E*.2,.35*d,U*.31*d,M);$r([[-E*.38,.32*d,U*.36*d],[-E*.5,.3*d,U*.39*d],[k[0],.26*d,U*.44*d],[k[0],k[1]+.01,k[2]]],.035,Re.rust,M)}ia(k,M)}A.heads=U=>{const k=Math.ceil(U/2);return[-1,1].flatMap(G=>a&&v!=="ohv"?sa(k,E,[0,.448*d,G*.14],[0,0,1],[0,1,G*.12],.06):sa(k,E,[0,.44*d+.042,G*(.2*d+.042)],[0,-G*.7,.7],[0,.7,G*.7],.075)).slice(0,U)},w.heads=new I(0,.46*d,0);const C=(a?.49:.56)*d,N=(a?.45:.52)*d,z=Kf(i.carb,0,C,0,n);w.carb=new I(0,C+.08,0),w.carbs=w.carb.clone().setY(C+.08+z.userData.dy),gt(E*.7,.08,.2*d,a?f:Re.alu,0,N-C,0,z),A.carbs=jf(z,C+.005),A.carb=U=>oS(U,E*.6,N+.042,.1*d-.022),A.engine=Yf(g,E*.4,.15*d,L*.8+.05);const B=[[-E*.58,.2*d,.48*d],[-E*.58,.2*d,-.48*d]];A.exh=U=>Qc(B,U),w.exh=new I(-E*.5,.2*d,0),gt(.05,.24*d,.26*d,f,E/2+.02,.27*d,0,m),A.cam=U=>$c(U,[E/2+.05,.27*d,0],.095*d,.11*d),w.cam=new I(E/2+.05,.27*d,0),Jc(p,E/2+.08,.14*d,.09*d,w);const V=a?E/2-.02:-E/2+.06;Tt(.03,.14,Re.black,V,C+.02,.06,p),Tt(.05,.06,Re.black,V,C+.1,.06,p),b=C+.17+z.userData.dy,w.front=E/2}Tt(.05,.06,f,w.front+.05,.36,0,g,lo).name="pump";const y=Mn("fan",g);y.position.set(w.front+.12,.36,0);for(let E=0;E<4;E++)gt(.012,.2,.06,Re.steel,0,0,0,y,[E*Math.PI/2,0,0]).geometry.translate(0,.1,0);return n.userData.h=b,w.top=new I(0,b,0),e&&(n.rotation.y=Math.PI),n}const uo=(i,e,t,n,s,r,o)=>{const a=new Pe(i,e);return a.position.set(t,n,s),o&&a.rotation.set(...o),a.castShadow=a.receiveShadow=!0,r.add(a),a},An=(i,e,t,n,s,r,o,a,c)=>uo(new $t(i,e,t),n,s,r,o,a,c),$i=(i,e,t,n,s,r,o,a,c=20,l=i)=>uo(new jt(l,i,e,c),t,n,s,r,o,a),js=[0,0,Math.PI/2],mp=[Math.PI/2,0,0],ra=(i,e)=>{const t=new $e;return t.name=i,e.add(t),t},ji=(i,e,t)=>new I(i,e,t),Zf=ji(0,-1,0),tl=new st({color:6184796,roughness:.7,metalness:.6}),uS=new st({color:2302239,roughness:.95,metalness:.1,side:Ct});function hS(i,e){const{L:t,W:n,fa:s,ra:r,tw:o}=e,a=i.body==="torpedo48",c=new $e;c.name="under";const l=c.userData.anchors={},u=c.userData.spots={},h=ra("pan",c);An(t*.86,.015,n*.82,uS,t/2,.3,0,h);for(const C of[-1,1])An(t*.8,.09,.07,Ut.black,t/2,.24,C*.42,h);An(.08,.08,.9,Ut.black,s-.9,.24,0,h);const f=ra("trans",c),d=/^auto/.test(i.trans),g=a?r+.15:s-.95,M=a?1:-1;$i(.16,.2,tl,g,.2,0,f,js,24,.12),d?($i(.11,.45,tl,g+M*.32,.2,0,f,js),An(.4,.03,.2,Ut.steel,g+M*.3,.09,0,f)):(An(.42,.16,.16,tl,g+M*.32,.2,0,f),An(.3,.012,.012,Ut.steel,g+M*.3,.14,.1,f),An(.3,.012,.012,Ut.steel,g+M*.3,.14,-.1,f));const m=g+M*.55;u.trans=ji(g+M*.25,.12,0),An(.16,.03,.22,Ut.black,g+M*.45,.1,0,f),l.trans=C=>Array.from({length:C},(N,z)=>({p:ji(g+M*(.45+(z%2?.05:-.05)),.085,(Math.floor(z/2)%2?1:-1)*.08+(z>=4?.03:0)),n:Zf.clone()}));const p=ra("final",c);if(!a){const C=m-(r+.25);$i(.035,Math.abs(C),Ut.steel,(m+r+.25)/2,.2,0,p,js)}uo(new ki(.17,24,16),Ut.iron,r,.3,0,p).scale.set(1,.9,1),$i(.13,.04,Ut.iron,r-.12,.3,0,p,js),$i(.04,o*2-.2,Ut.iron,r,.32,0,p,mp),An(.05,.03,.002,Ut.brass,r-.145,.22,.08,p),u.final=ji(r-.14,.3,0),l.final=C=>Array.from({length:C},(N,z)=>{const B=z/C*Math.PI*2;return{p:ji(r-.145,.3+Math.sin(B)*.11,Math.cos(B)*.11),n:ji(-1,0,0)}});const x=typeof PARTS<"u"?PARTS.exh.items.find(C=>C.id===i.exh):null,_=["i6","f144","b235","f226","b263"].includes(i.engine)&&!(x&&x.k==="split"),v=_?[1]:[-1,1],R=i.pipes==="glass",T=ra("pipes",c),A=Ut.rust.clone(),w=Ut.steel.clone(),b=Ut.chrome.clone();T.userData.mats=[A,w,b];const y=a?r+.3:s-.4,E=a?t+.05:-.05;for(const C of v){const N=C*.32,z=a?r+.75:(r+s)/2-.3,B=.17;$r([[y,.24,N],[y+M*.4,.15,N],[z-M*-.35,B,N]],.025,w,T),R?$i(.05,.55,b,z,B,N,T,js):uo(new jt(.1,.1,.6,24),A,z,B,N,T,js).scale.set(1,1,.65),$r([[z+M*.3,B,N],[r-.5*-M,.2,N],[r,.42,N*1.1],[r+M*.4,.22,N*1.2],[E,.2,N*1.25]],.022,w,T)}u.pipes=ji(a?r+.75:(r+s)/2-.3,.17,.32);const L=a?r+.75:(r+s)/2-.3;return l.pipes=C=>Array.from({length:C},(N,z)=>{const B=v.length>1&&z%2?-1:1,V=v.length>1?Math.floor(z/2):z,U=v.length>1?Math.ceil(C/2):C;return{p:ji(L-.4+V*.8/Math.max(1,U-1),.1,B*.32),n:Zf.clone()}}),c}function fS(i,e){const t=new $e;t.name="stands";for(const n of[i.fa-.35,i.ra+.3])for(const s of[-1,1]){const r=new $e;r.position.set(n,0,s*.42),t.add(r);for(let o=0;o<4;o++){const a=o*Math.PI/2+.785;uo(new jt(.012,.012,e*1.05,6),Ut.steel,Math.cos(a)*.07,e/2,Math.sin(a)*.07,r,[Math.sin(a)*.25,0,-Math.cos(a)*.25])}$i(.02,e*.5,Ut.steel,0,e*.75,0,r),An(.08,.03,.06,Ut.steel,0,e+.2,0,r)}return t}function dS(){const i=new $e;i.name="crawler";const e=new st({color:10365474,roughness:.5,metalness:.3});An(1,.03,.42,e,0,.09,0,i),An(.22,.05,.3,Ut.black,.42,.12,0,i);for(const t of[-.42,.42])for(const n of[-.17,.17])$i(.035,.025,Ut.black,t,.035,n,i,mp),An(.03,.04,.03,Ut.steel,t,.065,n,i);return i}const oa=.32,Da={chooser:[["engine","ENGINE"],["pipes","EXHAUST"],["trans","GEARBOX"],["final","REAR END"],["tyres","TYRES"]],engine:[["carb","INTAKE"],["carbs","CARBS"],["cam","CAM"],["tune","TIMING"]]},Tn=new I,aa=new an;function pS(i){const e={orb:{pose:null,yaw:0,pitch:0,zoom:1},car:null,key:"",geo:null,eng:null,under:null,bay:null,stands:null,bolts:null,wheelBolts:null,clipped:!1,pose:"chooser",cam:{p:new I,t:new I,ok:!1},planes:[],rects:{}},t=dS();i.add(t),t.visible=!1;const n=new Ya(16773336,0,4,2);i.add(n);const s=new jt(.022,.022,.02,6),r=new jt(.03,.03,.005,16),o=new Mr(.012,16),a=new Ru(.012,.026,20),c=new st({color:14735807,roughness:.3,metalness:.85,emissive:2762525}),l=new Ot({color:197379,side:Ct}),u=new Ot({color:14208948,side:Ct}),h=new $e;h.visible=!1,i.add(h);{const b=Ut.black,y=new Pe(new jt(.035,.03,.16,16),b);y.rotation.x=Math.PI/2,h.add(y);const E=new Pe(new jt(.036,.036,.012,20),new Ot({color:16774352}));E.rotation.x=Math.PI/2,E.position.z=-.085,h.add(E),h.userData.lens=E;const L=new Pe(new $t(.03,.11,.04),b);L.position.set(0,-.06,.03),L.rotation.x=.3,h.add(L);const C=new Pe(new jt(.006,.006,.5,6),new st({color:9050644,roughness:.6}));C.position.set(0,-.12,.25),C.rotation.x=1.1,h.add(C)}const f=new Pe(new io(.07,1,20,1,!0),new Ot({color:16774352,transparent:!0,opacity:.16,depthWrite:!1,side:Ct,blending:ya}));f.visible=!1,i.add(f);const d=new Du(16774876,0,2,.35,.4,1.5);i.add(d),i.add(d.target);function g(b,y){b.updateMatrixWorld(!0);const E=new Oe().copy(b.matrixWorld).invert(),L=b.userData.L,C=b.userData.W,N=[],z=[],B=[],V=[];b.traverse(J=>{if(!J.isMesh||!/(^|\|)W_/.test((J.name||"")+"|"+(J.parent&&J.parent.name||"")))return;aa.setFromObject(J).applyMatrix4(E);const ae=aa.getSize(Tn.clone());if(ae.x>1.3)return;const O=aa.getCenter(Tn.clone());N.push(O.x),z.push(Math.abs(O.z)),B.push(ae.y/2),V.push(aa.clone())});const U=V.filter(J=>J.getCenter(Tn).z>0).sort((J,ae)=>J.getCenter(Tn).x-ae.getCenter(new I).x);let k=null;if(U.length){const J=U[0].clone(),ae=U[0].getCenter(new I).x;U.forEach(ve=>{Math.abs(ve.getCenter(Tn).x-ae)<.3&&J.union(ve)});const O=J.getCenter(new I);k={x:O.x,y:O.y,face:J.max.z}}const G=N.length?Math.max(...N):L*.78,j=N.length?Math.min(...N):L*.24,se=z.length?Math.max(...z):C/2-.2,le=B.length?Math.max(...B):.35;let H=0;const ee=new I,oe=y?.15:G-.75,Q=y?j-.05:Math.min(G+.6,L-.25),ge=Math.max(1,Math.round((Q-oe)/.1)),_e=new Array(ge).fill(0);b.traverse(J=>{if(!J.isMesh||!J.material||!J.material.isMeshPhysicalMaterial||J.material.transparent)return;const ae=J.geometry.attributes.position,O=new Oe().multiplyMatrices(E,J.matrixWorld);for(let ve=0;ve<ae.count;ve+=2){ee.fromBufferAttribute(ae,ve).applyMatrix4(O);const ue=y?j-.5:G;if(ee.x>ue-.3&&ee.x<ue+.2&&Math.abs(ee.z)<.3&&(H=Math.max(H,ee.y)),ee.x>oe&&ee.x<Q&&Math.abs(ee.z)<.3){const Ce=Math.min(ge-1,Math.floor((ee.x-oe)/.1));_e[Ce]=Math.max(_e[Ce],ee.y)}}});const we=_e.filter(J=>J>.5),We=we.length?Math.min(...we)-.05:H-.06;return H<.6&&(H=.95),{L,W:C,fa:G,ra:j,tw:se,r:le,hood:H,cut:Math.min(We,H-.06),rear:!1,hw:Math.min(.55,C/2-.3),wheel:k||{x:j,y:le,face:se+.13}}}function M(b,y){const E=b.car,L=b.job,C=L?L.cat:W.area,N={...E};L&&(N[L.cat]=L.phase==="empty"?null:L.fitId);const z=JSON.stringify([N,C,L&&L.phase]);if(z===e.key&&e.car===y)return;if(e.key=z,e.car!==y){for(const _e of["eng","under","bay","stands"])e[_e]&&e[_e].removeFromParent();e.eng=e.under=e.bay=e.stands=null,e.car=y,e.clipped=!1,e.geo=g(y,E.body==="torpedo48"),e.geo.rear=E.body==="torpedo48"}const B=e.geo;e.eng&&e.eng.removeFromParent(),e.under&&e.under.removeFromParent();const V={...N,engine:N.engine||E.engine,carb:N.carb||E.carb,exh:N.exh||E.exh,pipes:N.pipes||E.pipes,cam:N.cam||E.cam,trans:N.trans||E.trans,heads:N.heads||E.heads},U=lS(V,{rear:B.rear}),k=U.userData.h,G=B.hood-.1-.2,j=Math.min(1,G/k);U.scale.setScalar(j),U.position.set(B.rear?B.ra-.55:B.fa-.2,Math.max(.2,B.hood-.1-k*j),0),e.engY=U.position.y,U.visible=N.engine!==null;for(const _e of["carb","carbs","cam","exh","heads"]){const we=U.getObjectByName(_e);we&&(we.visible=N[_e]!==null)}y.add(U),e.eng=U;const se=hS({...V,body:E.body},B);y.add(se),e.under=se;for(const _e of["trans","final","pipes"]){const we=se.getObjectByName(_e);we&&(we.visible=N[_e]!==null)}if(e.bay||(e.bay=x(B),y.add(e.bay),m(y,B)),e.stands||(e.stands=fS(B,oa),e.stands.position.y=-oa,y.add(e.stands)),e.bolts&&e.bolts.removeFromParent(),e.bolts=null,!C||C==="tune")return;const le=N[C]??E[C],H=window.boltSpots?window.boltSpots(C,le).length:4;let ee,oe;if(C==="tyres"){ee=y;const _e=B.wheel;oe=Array.from({length:H},(we,We)=>{const J=We/H*Math.PI*2+.3;return{p:new I(_e.x+Math.cos(J)*.065,_e.y+Math.sin(J)*.065,_e.face+.004),n:new I(0,0,1)}})}else["engine","carb","carbs","cam","exh","heads"].includes(C)?(ee=U,oe=U.userData.anchors[C](H)):(ee=se,oe=se.userData.anchors[C](H));const Q=new $e;Q.name="bolts",ee.add(Q),e.bolts=Q;const ge=(ee===se?1.4:ee===y?.9:1)/(ee===U?U.scale.x:1);oe.slice(0,H).forEach((_e,we)=>{const We=new $e;We.scale.setScalar(ge),We.position.copy(_e.p),We.quaternion.setFromUnitVectors(new I(0,1,0),_e.n.clone().normalize()),Q.add(We);const J=new Pe(s,c);J.position.y=.014,We.add(J);const ae=new Pe(r,c);ae.position.y=.003,We.add(ae);const O=new $e,ve=new Pe(o,l),ue=new Pe(a,u);ve.position.z=ue.position.z=.002,ve.position.z=.0025,O.add(ve,ue),O.rotation.x=-Math.PI/2,We.add(O),We.userData={head:J,w:ae,hl:O,n:_e.n}})}function m(b,y){const{x0:E,x1:L}=e.bay.userData,C=new Oe().copy(b.matrixWorld).invert(),N=new an,z=new I,B=new I;b.traverse(V=>{if(!V.isMesh||R(V)||!V.visible)return;N.setFromObject(V).applyMatrix4(C),N.getCenter(z),N.getSize(B);const U=[].concat(V.material).map(j=>j.name||"").join();if(z.x>E&&z.x<L&&Math.abs(z.z)<y.hw&&z.y>.25&&z.y<y.hood-.04&&(/engine/i.test(U)||B.x<L-E+.3&&B.z<y.hw*2+.3&&B.y<.9)){V.visible=!1,V.userData.bayHid=!0;return}if([].concat(V.material).some(j=>j.transparent))return;const G=new an(new I(E+.02,.22,-y.hw+.01),new I(L-.02,y.hood-.03,y.hw-.01));N.intersectsBox(G)&&p(V,G,C)})}function p(b,y,E){const L=b.geometry,C=L.attributes.position,N=new Oe().multiplyMatrices(E,b.matrixWorld),z=new I,B=L.index?L.index.array:Array.from({length:C.count},(G,j)=>j),V=[],U=G=>y.containsPoint(z.fromBufferAttribute(C,G).applyMatrix4(N));for(let G=0;G+2<B.length;G+=3)U(B[G])&&U(B[G+1])&&U(B[G+2])||V.push(B[G],B[G+1],B[G+2]);if(V.length===B.length||L.groups.length)return;const k=L.clone();k.setIndex(V),b.userData.geo0=L,b.geometry=k}function x(b){const y=new $e;y.name="bay";const E=new st({color:1710618,roughness:.9,side:Ct}),L=b.rear?.15:b.fa-.75,C=b.rear?b.ra-.05:Math.min(b.fa+.6,b.L-.25),N=(L+C)/2,z=C-L,B=b.hood-.42;for(const k of[-1,1]){const G=new Pe(new ht(z,B),E);G.position.set(N,.3+B/2,k*(b.hw+.03)),y.add(G)}const V=new Pe(new ht(b.hw*2+.06,B),E);V.rotation.y=Math.PI/2,V.position.set(b.rear?C:L,.3+B/2,0),y.add(V);const U=y.userData.rad=new Pe(new $t(.06,B*.9,b.hw*1.7),Ut.black);return U.position.set(b.rear?L+.05:C-.05,.3+B*.48,0),y.add(U),Object.assign(y.userData,{x0:L,x1:C}),y}function _(b,y){if(y!==e.clipped){if(e.clipped&&y&&_(b,!1),e.clipped=y,y){const E=e.geo,L=b.matrixWorld,C=(V,U,k,G)=>new Pi(new I(V,U,k),G).applyMatrix4(L);let{x0:N,x1:z}=e.bay.userData,B=E.cut;if(y==="front"){const V=e.eng.localToWorld(e.eng.userData.spots.tune.clone()).applyMatrix4(new Oe().copy(L).invert());B=Math.min(B,V.y-.14),E.rear?N=-.3:z=E.L+.3}e.planes=[C(0,-1,0,B),C(1,0,0,-z),C(-1,0,0,N),C(0,0,1,-E.hw),C(0,0,-1,-E.hw)]}b.traverse(E=>{if(!(!E.isMesh||E.parent&&R(E)))if(y){E.userData.m0||(E.userData.m0=E.material);const L=C=>{const N=C.clone();return N.clippingPlanes=e.planes,N.clipIntersection=!0,N.clipShadows=!0,N.side=gi,N};E.material=Array.isArray(E.userData.m0)?E.userData.m0.map(L):L(E.userData.m0)}else E.userData.m0&&(E.material=E.userData.m0,delete E.userData.m0)})}}const v=()=>e.geo&&e.geo.rear?-1:1,R=b=>{for(let y=b;y;y=y.parent)if(["engine-root","under","bay","stands","bolts"].includes(y.name)||y===e.eng)return!0;return!1};function T(b,y){if(e.seeCar===y&&e.seeObj===b)return;e.seeCar=y,e.seeObj=b;let E=b;if(!y)for(;E.parent;)E=E.parent;E.traverse(L=>{if(!(!L.isMesh||R(L)))for(const C of[].concat(L.material))y?(C.userData.op0===void 0&&(C.userData.op0=[C.transparent,C.opacity,C.depthWrite]),C.transparent=!0,C.opacity=Math.min(C.opacity,.22),C.depthWrite=!1):C.userData.op0&&([C.transparent,C.opacity,C.depthWrite]=C.userData.op0,delete C.userData.op0),C.needsUpdate=!0})}function A(b){const y=e.geo,E=e.eng.userData.spots,L=B=>e.eng.localToWorld(B.clone()),C=B=>e.car.localToWorld(new I(...B)),N=y.rear?-1:1,z=y.rear?y.ra-.55:y.fa-.2;switch(b){case null:case void 0:return["chooser",C([y.L*.02,1.75-oa,y.W/2+2.8]),C([y.L*.47,.3,0])];case"engine":return["engine",C([z+N*.75,y.hood+.95,.3]),C([z+N*.1,y.hood-.4,0])];case"heads":{const B=L(E.heads),V=e.eng.name,U=V==="F6"?[N*.12,.85,N*.18]:V==="V8"||V==="FLAT"?[N*.35,1.25,.02]:[N*.45,.75,.35];return["heads",B.clone().add(new I(...U)),B]}case"carb":case"carbs":{const B=L(E[b]||E.carb),V=b==="carbs"?1.35:1;return["carb",B.clone().add(new I(N*.3*V,.55*V,.22*V)),B]}case"cam":{const B=L(E.cam);return["cam",B.clone().add(new I(N*.85,.12,.14)),B]}case"tune":{const B=L(E.tune);return["tune",B.clone().add(new I(N*.55,.3,.2)),B]}case"exh":{const B=L(E.exh),V=e.eng.name==="I6"||e.eng.name==="I8";return["exhtop",B.clone().add(new I(N*(V?.2:.12),V?1:1.4,V?.15:0)),B]}case"tyres":{const B=y.wheel;return["wheel",C([B.x+.35,B.y+.2,B.face+1]),C([B.x,B.y,B.face])]}default:{const B=e.under.localToWorld(e.under.userData.spots[b].clone()),V=e.car.localToWorld(new I(0,0,0)).z,U=B.clone();return U.y=.14,U.x+=b==="final"?-.75:b==="pipes"?1.25:.8,U.z=V+(b==="pipes"?0:.2),["under",U,B]}}}function w(b,y,E){if(Tn.copy(b).project(E),Tn.z>1||Math.abs(Tn.x)>1||Math.abs(Tn.y)>1)return null;const L=(Tn.x+1)*160,C=(1-Tn.y)*100;return C<16||C>188?null:{x:Math.round(L-y/2),y:Math.round(C-y/2),w:y,h:y}}return{get pose(){return e.pose},orbit(b,y){const E=e.orb;E.yaw-=b,E.pitch=Math.max(-1.2,Math.min(1.2,E.pitch+y))},zoom(b){e.orb.zoom=Math.max(.35,Math.min(2.2,e.orb.zoom*b))},get orb(){return{...e.orb}},dbg:()=>{const b=new Oe().copy(e.car.matrixWorld).invert(),y=E=>E.clone().applyMatrix4(b).toArray().map(L=>+L.toFixed(2));return{geo:e.geo,cam:y(e.cam.p),tgt:y(e.cam.t),eng:e.eng.position.toArray(),sc:e.eng.scale.x,bay:[e.bay.userData.x0,e.bay.userData.x1]}},get clipped(){return!!e.clipped},rect:b=>e.rects[b]||null,leave(b){if(e.car){if(T(e.car,!1),_(e.car,!1),e.car.traverse(y=>{y.userData.bayHid&&(y.visible=!0,delete y.userData.bayHid),y.userData.geo0&&(y.geometry.dispose(),y.geometry=y.userData.geo0,delete y.userData.geo0)}),e.car){e.car.position.y=0;const y=e.car.getObjectByName("shadow");y&&(y.visible=!0)}for(const y of["eng","under","bay","stands"])e[y]&&e[y].removeFromParent();e.eng=e.under=e.bay=e.stands=e.bolts=null,e.car=null,e.key="",t.visible=!1,n.intensity=0,h.visible=!1,f.visible=!1,d.intensity=0,e.cam.ok=!1}},update(b,y,E,L){var oe;if(!y||!b.car)return!1;y.position.y=oa;const C=y.getObjectByName("shadow");C&&(C.visible=!1),M(b,y),y.updateMatrixWorld(!0);const N=b.job?b.job.cat:W.area,[z,B,V]=A(N);e.pose=z;const U=e.orb;if(U.pose!==z&&(U.pose=z,U.yaw=U.pitch=0,U.zoom=1),U.yaw||U.pitch||U.zoom!==1){const Q=new fg().setFromVector3(B.clone().sub(V));Q.theta+=U.yaw,Q.phi=Math.min(z==="under"?1.75:1.5,Math.max(.05,Q.phi-U.pitch)),Q.radius*=U.zoom,B.copy(V).add(new I().setFromSpherical(Q)),z!=="under"&&(B.y=Math.max(B.y,.05))}_(y,z==="cam"||z==="tune"?"front":z==="engine"||z==="carb"||z==="exhtop"||z==="heads"?"hood":!1);const k=z==="cam"||z==="tune";e.eng.traverse(Q=>{Q.name==="cleaner"&&(Q.visible=z!=="carb"&&z!=="exhtop"&&z!=="heads"),Q.name==="rocker"&&(Q.visible=z!=="heads"),(Q.name==="fan"||Q.name==="pump")&&(Q.visible=!k)});const G=((oe=(e.under.getObjectByName("pipes")||{}).userData)==null?void 0:oe.mats)||[];T(y,z==="under"&&N==="final");for(const Q of G){const ge=z==="under"&&N!=="pipes";Q.transparent=ge,Q.opacity=ge?.22:1,Q.depthWrite=!ge}const j=e.eng.getObjectByName("damper");if(h.visible=z==="tune",d.intensity=0,j){const Q=b.car.timing??(typeof TIMING_STOCK<"u"?TIMING_STOCK:6);j.rotation.x=Q*dp;const ge=j.getObjectByName("mark");if(z==="tune"){e.flash=((e.flash||0)+L)%.2;const _e=e.flash<.06;f.visible=_e,ge.visible=_e,h.userData.lens.material.color.setHex(_e?16777215:6971984);const we=e.eng.localToWorld(e.eng.userData.spots.tune.clone());h.position.copy(we).add(new I(v()*.3,.06,-.22)),h.lookAt(we),h.rotateY(Math.PI),d.position.copy(h.position),d.target.position.copy(we),d.intensity=_e?6:0;const We=h.position.distanceTo(we);f.scale.set(1,We,1),f.position.lerpVectors(h.position,we,.5),f.quaternion.setFromUnitVectors(new I(0,-1,0),we.clone().sub(h.position).normalize()),e.eng.position.y=e.engY+(Math.random()-.5)*.002}else ge.visible=!0,f.visible=!1}if(e.bay.userData.rad.visible=z!=="cam"&&z!=="tune",t.visible=!0,y.localToWorld(new I(0,0,0)),z==="under")t.position.set(B.x-.3,0,B.z),t.rotation.y=0;else{const Q=y.localToWorld(new I(e.geo.L*.5,0,e.geo.W/2+.9));t.position.set(Q.x,0,Q.z),t.rotation.y=.3}n.intensity=z==="chooser"?0:z==="under"?1.6:z==="tune"?.35:1.4,n.position.copy(B).add(new I(0,z==="under"?.15:.3,0));const se=e.cam.ok?Math.min(1,L*4):1;e.cam.p.lerp(B,se),e.cam.t.lerp(V,se),e.cam.ok=!0,E.position.copy(e.cam.p),E.lookAt(e.cam.t);const le=z==="under"?70:z==="chooser"?50:55;if(Math.abs(E.fov-le)>.01&&(E.fov=le,E.updateProjectionMatrix()),E.updateMatrixWorld(),E.updateProjectionMatrix(),e.bolts){const Q=b.job;e.bolts.children.forEach((ge,_e)=>{const we=W.spin.find(ve=>ve.i===_e),We=Q?Q.phase==="fit"&&W.in.has(_e):!W.out.has(_e),J=ge.userData;let ae=0,O=We;if(we){const ve=Math.min(1,we.t/.35);ae=(we.dir==="out"?ve:1-ve)*.05,O=!0,J.head.rotation.y=ve*6}J.head.visible=J.w.visible=O,J.hl.visible=!O,J.head.position.y=.011+ae})}const H=e.rects;for(const Q of Object.keys(H))delete H[Q];const ee=z==="chooser"?Da.chooser:z==="engine"?Da.engine:[];for(const[Q]of ee){let ge;Q==="engine"?ge=e.eng.localToWorld(e.eng.userData.spots.top.clone()):["carb","carbs","cam","tune"].includes(Q)?ge=e.eng.localToWorld(e.eng.userData.spots[Q].clone()):Q==="tyres"?ge=y.localToWorld(new I(e.geo.ra,e.geo.r,e.geo.tw+.1)):ge=e.under.localToWorld(e.under.userData.spots[Q].clone()),H[Q]=w(ge,18,E)}return e.bolts&&e.bolts.children.forEach((Q,ge)=>{Q.getWorldPosition(Tn),H["bolt"+ge]=w(Tn.clone(),12,E)}),!0}}}const Qa={S:()=>typeof S<"u"?S:null,RIVALS:()=>typeof RIVALS<"u"?RIVALS:[]};let Fn=null,pn=null,on=null,Ii=null,Na=!1;const mn={},Vr={names:[],beaten:[],month:"JUNE 1963",ad:!1};function mS(){const s=Bt(1024,1024,(x,_,v)=>{x.fillStyle="#8d877d",x.fillRect(0,0,_,v),ar(x,_,v,3e4,.25,["#6f6a62","#a39d92","#5d5850"]),x.strokeStyle="rgba(60,55,50,.6)",x.lineWidth=3,x.beginPath(),x.moveTo(0,v/2),x.lineTo(_,v/2+6),x.moveTo(_/2,0),x.lineTo(_/2-4,v),x.stroke();for(let R=0;R<9;R++){const T=rt()*_,A=rt()*v,w=30+rt()*120,b=x.createRadialGradient(T,A,0,T,A,w);b.addColorStop(0,"rgba(25,22,18,.55)"),b.addColorStop(1,"rgba(25,22,18,0)"),x.fillStyle=b,x.fillRect(T-w,A-w,w*2,w*2)}},[2,2]);Mt(new ht(4.6*2,5- -3.6),pe(16777215,.62,0,{map:s}),0,0,(-3.6+5)/2,{rx:-Math.PI/2,cast:!1});const r=Bt(1024,512,(x,_,v)=>{for(let R=0;R<_;R+=64){const T=90+rt()*40;x.fillStyle=`rgb(${T+40},${T},${T*.6})`,x.fillRect(R,0,64,v),ar(x,64,v,0,0,[]),x.fillStyle="rgba(40,25,15,.7)",x.fillRect(R,0,3,v);for(let A=0;A<40;A++)x.fillStyle=`rgba(60,35,20,${.1+rt()*.15})`,x.fillRect(R+4+rt()*56,rt()*v,1+rt()*2,30+rt()*120)}},[3,1]),o=pe(16777215,.85,0,{map:r}),a=-4.3,c=-.9,l=2.5;ze(a+4.6,3.1,.12,o,(-4.6+a)/2,3.1/2,-3.6),ze(4.6-c,3.1,.12,o,(c+4.6)/2,3.1/2,-3.6),ze(c-a,3.1-l,.12,o,(a+c)/2,l+(3.1-l)/2,-3.6),ze(.12,3.1,5- -3.6,o,-4.6,3.1/2,(-3.6+5)/2),ze(.12,3.1,5- -3.6,o,4.6,3.1/2,(-3.6+5)/2);{ze(-3.5+4.6,3.1,.12,o,(-4.6+-3.5)/2,3.1/2,5),ze(.8- -2.6,3.1,.12,o,(-2.6+.8)/2,3.1/2,5),ze(4.6-2.8,3.1,.12,o,(2.8+4.6)/2,3.1/2,5),ze(-2.6- -3.5,3.1-2.1,.12,o,(-3.5+-2.6)/2,2.1+(3.1-2.1)/2,5),ze(2.8-.8,1.05,.12,o,(.8+2.8)/2,1.05/2,5),ze(2.8-.8,3.1-2.15,.12,o,(.8+2.8)/2,2.15+(3.1-2.15)/2,5),Mt(new ht(2.8-.8,2.15-1.05),pe(16763024,.2,0,{emissive:14260844,emissiveIntensity:.9,side:Ct}),(.8+2.8)/2,(1.05+2.15)/2,5+.02,{cast:!1});for(const b of[.8,(.8+2.8)/2,2.8])ze(.05,2.15-1.05,.06,pe(15261900,.6),b,(1.05+2.15)/2,5-.04);ze(2.8-.8+.1,.05,.08,pe(15261900,.6),(.8+2.8)/2,(1.05+2.15)/2,5-.04),ze(2.8-.8+.2,.05,.18,pe(15261900,.6),(.8+2.8)/2,1.05-.02,5-.08),ze(-2.6- -3.5,2.1,.06,pe(7031342,.7),(-3.5+-2.6)/2,2.1/2,5-.05),dn(.03,.05,pe(13152368,.3,.9),-2.6-.12,1,5-.1,{rx:Math.PI/2}),[[-1.6,1.9,"#e7c33a"],[-.9,1.75,"#2b4a8a"],[-.2,1.95,"#f2efe6"]].forEach(([b,y,E])=>ze(.3,.15,.01,pe(E,.5,.3),b,y,5-.07)),dn(.19,.03,pe(14540253,.15,1),3.6,1.7,5-.08,{rx:Math.PI/2})}ze(4.6*2,.1,5- -3.6,pe(4863526,.9),0,3.1,(-3.6+5)/2);for(let x=-4.6+.6;x<4.6;x+=1.2)ze(.12,.22,5- -3.6,pe(5979944,.85),x,3.1-.15,(-3.6+5)/2);dn(.22,c-a+.2,pe(8093560,.5,.6),(a+c)/2,l+.25,-3.6+.25,{rz:Math.PI/2}),Hu(3100550,14260844,16762250),Mt(new ht(200,200),pe(6974010,.95),0,-.01,-3.6-100,{rx:-Math.PI/2,cast:!1});for(let x=-16;x<10;x+=.35)ze(.12,1.1+rt()*.1,.04,pe(13219738,.9),x,.55,-3.6-9);dn(.12,9,pe(4930090,.9),-7,4.5,-3.6-14),ze(2.2,.12,.12,pe(4930090,.9),-7,8.4,-3.6-14);const u=new $e;pn.add(u),u.position.set(-11,0,-3.6-22),ze(8,3.2,6,pe(12044208,.9),0,1.6,0,{parent:u}),Mt(new io(6.2,2.4,4),pe(5913395,.9),0,4.4,0,{ry:Math.PI/4,parent:u}),ze(1.2,.9,.05,pe(16765578,.4,0,{emissive:16756816,emissiveIntensity:1.2}),1.6,1.8,3.02,{parent:u});for(let x=0;x<6;x++){const _=new $e;_.position.set(-22+x*5+rt()*2,0,-3.6-30-rt()*10),pn.add(_),dn(.3,3,pe(4863268),0,1.5,0,{parent:_}),Mt(new ki(2.8+rt(),12,10),pe(4151850,.95),0,4.6,0,{parent:_})}const h=new rs(16756848,3.2);h.position.set(-9,3.2,-16),h.target.position.set(-1.5,0,2),pn.add(h,h.target),h.castShadow=!0,h.shadow.mapSize.set(4096,4096),Object.assign(h.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:60}),h.shadow.bias=-3e-4,h.shadow.normalBias=.02,pn.add(new qa(10466520,3811868,.35)),dn(.004,.6,pe(1118481),.2,3.1-.3,.6,{cast:!1}),Mt(new ki(.05,16,12),new st({color:16769704,emissive:16760944,emissiveIntensity:14}),.2,3.1-.65,.6,{cast:!1}),Mt(new io(.22,.13,24,1,!0),pe(2906682,.5,.3,{side:Ct}),.2,3.1-.58,.6,{cast:!1}),Ms(16761466,7,.2,3.1-.72,.6,0,!0);const f=pe(8016435,.75);ze(2.6,.08,.7,f,2.6,.92,-3.6+.42);for(const x of[1.4,3.8])for(const _ of[-3.6+.15,-3.6+.7])ze(.08,.92,.08,f,x,.46,_);ze(2.5,.05,.6,f,2.6,.25,-3.6+.42),Li(.18,.14,.2,.02,pe(2837102,.4,.6),1.6,1.03,-3.6+.55),Li(.6,.3,.3,.02,pe(10688026,.35,.4),3.4,1.11,-3.6+.35),ze(.62,.02,.32,pe(13421772,.2,1),3.4,1.27,-3.6+.35);const d=Bt(1024,512,(x,_,v)=>{x.fillStyle="#b08a5e",x.fillRect(0,0,_,v),x.fillStyle="rgba(50,30,15,.55)";for(let T=8;T<_;T+=22)for(let A=8;A<v;A+=22)x.beginPath(),x.arc(T,A,3,0,7),x.fill();x.fillStyle="#30302f";const R=(T,A,w,b,y=0)=>{x.save(),x.translate(T,A),x.rotate(y),x.fillRect(-w/2,-b/2,w,b),x.restore()};for(let T=0;T<9;T++)R(80+T*26,160,10,150-T*9),R(80+T*26,82,26,12);R(420,200,26,200),R(420,100,80,26),R(560,220,18,230,.12),R(650,230,20,210,-.1),x.fillStyle="#8a1d16",R(640,130,34,70,-.1),x.fillStyle="#30302f";for(let T=0;T<6;T++)R(760+T*36,200,12,120+T*14);R(880,380,300,14)});mn.work=Mt(new ht(2.4,1.2),pe(16777215,.85,0,{map:d}),2.6,1.75,-3.6+.07,{cast:!1}),ze(2.6,.04,.3,f,2.6,2.55,-3.6+.2);const g=(x,_,v)=>{const R=Bt(256,128,(T,A,w)=>{T.fillStyle=_,T.fillRect(0,0,A,w),T.fillStyle="#f6efe0",T.fillRect(0,44,A,40),T.fillStyle=_,T.font="bold 30px Helvetica",T.fillText(v,14,76)});dn(.07,.2,pe(16777215,.35,.5,{map:R}),x,2.67,-3.6+.2)};["#b3261e","#e0b028","#2d6b3a","#b3261e","#1f4f8a","#e0b028","#b3261e"].forEach((x,_)=>g(1.6+_*.17,x,["MOTOR","OIL"][_%2])),mn.radio=Li(.4,.24,.18,.05,pe(3912613,.35,.1),3.4,2.69,-3.6+.2),Mt(new Mr(.07,24),pe(15787720,.3,0,{emissive:16755285,emissiveIntensity:.4}),3.33,2.69,-3.6+.295,{cast:!1});const M=Bt(1024,640,(x,_,v)=>{x.fillStyle="#26302b",x.fillRect(0,0,_,v),ar(x,_,v,6e3,.15,["#cfd6cf"]),x.fillStyle="#e9eee6",x.font="64px 'VT323', monospace",x.fillText("THE LADDER",300,90),Vr.names.forEach((R,T)=>{x.font="48px 'VT323', monospace",x.fillText(`${6-T}. ${R.toUpperCase()}`,70,170+T*72),Vr.beaten[T]&&(x.strokeStyle="#f2d14a",x.lineWidth=5,x.beginPath(),x.moveTo(60,155+T*72),x.lineTo(620,160+T*72),x.stroke())})});ze(.05,1.3,2.1,pe(5979944),-4.6+.08,1.75,.1),mn.ladder=Mt(new ht(2,1.2),pe(16777215,.9,0,{map:M}),-4.6+.115,1.75,.1,{ry:Math.PI/2,cast:!1});const m=Vr.ad?Bt(512,768,(x,_,v)=>{x.fillStyle="#14110f",x.fillRect(0,0,_,v),x.fillStyle="#e8c23a",x.fillRect(18,18,_-36,v-36),x.fillStyle="#14110f",x.fillRect(30,30,_-60,v-60),x.textAlign="center",x.fillStyle="#f3e6c4",x.font="bold 40px Georgia",x.fillText("THE STARLITE PRESENTS",_/2,92),x.fillStyle="#e8c23a",x.font="bold 92px Georgia",x.fillText("LABOR",_/2,196),x.fillText("DAY",_/2,290),x.fillStyle="#d2402c",x.font="bold 76px Georgia",x.fillText("DRAG",_/2,386),x.fillText("NIGHT",_/2,466),x.fillStyle="#f3e6c4",x.font="bold 36px Georgia",x.fillText("MONDAY SEPT. 2",_/2,536),x.font="30px Georgia",x.fillText("8 CARS · KNOCKOUT",_/2,586),x.fillText("$250 TO ENTER",_/2,628),x.fillStyle="#e8c23a",x.font="bold 44px Georgia",x.fillText("WINNER TAKES $2,000",_/2,700)}):Bt(512,768,(x,_,v)=>{const R=x.createLinearGradient(0,0,0,v);R.addColorStop(0,"#1b2450"),R.addColorStop(1,"#d8562c"),x.fillStyle=R,x.fillRect(0,0,_,v),x.fillStyle="#f7e9c8",x.font="bold 82px Georgia",x.textAlign="center",x.fillText("STARLITE",_/2,130),x.font="40px Georgia",x.fillText("DRIVE-IN",_/2,185),x.beginPath();for(let T=0;T<10;T++){const A=-Math.PI/2+T*Math.PI/5,w=T%2?50:120;x.lineTo(_/2+Math.cos(A)*w,360+Math.sin(A)*w)}x.fillStyle="#ffd34a",x.fill(),x.fillStyle="#f7e9c8",x.font="bold 44px Georgia",x.fillText("FRIDAY NITE",_/2,590),x.font="30px Georgia",x.fillText("CAR-HOP SERVICE",_/2,640),x.fillText("ROUTE 9 · GILMORE FLATS",_/2,690)});mn.tune=Mt(new ht(.62,.93),pe(16777215,.7,0,{map:m}),.6,1.75,-3.6+.07,{cast:!1});const p=Bt(400,560,(x,_,v)=>{x.fillStyle="#f3ecdc",x.fillRect(0,0,_,v),x.fillStyle="#a3161a",x.fillRect(0,0,_,220),x.fillStyle="#f3ecdc",x.font="bold 56px Georgia",x.textAlign="center",x.fillText("RUIZ",_/2,100),x.font="30px Georgia",x.fillText("TIRE & BATTERY",_/2,160),x.fillStyle="#222",x.font="bold 40px Georgia",x.fillText(Vr.month,_/2,290),x.font="26px Georgia";for(let R=1;R<=31;R++){const T=(R+0)%7,A=Math.floor((R+0)/7);x.fillText(R,40+T*53,345+A*44)}});mn.sleep=Mt(new ht(.4,.56),pe(16777215,.8,0,{map:p}),4.05,1.75,-3.6+.07,{cast:!1});for(let x=0;x<4;x++)Mt(new Cu(.27,.11,14,32),pe(1447446,.9),-3.6,.11+x*.22,-3.6+.6,{rx:Math.PI/2});dn(.29,.88,pe(2972730,.45,.3),-3.6,.44,2.9),dn(.3,.04,pe(2972730,.45,.3),-3.6,.88,2.9),Li(.7,.12,.3,.03,pe(10688026,.4,.4),3.7,.12,3.1),ze(.06,.06,1.1,pe(3355443,.4,.8),3.7,.4,3.6,{rx:.5}),Li(.45,.06,1,.02,pe(4025226,.5,.2),2.6,.1,2.6,{ry:.3}),gS(4.6,-3.6)}function gS(i,e){const t=(l,u,h,f,d)=>Bt(l,u,(g,M,m)=>{g.fillStyle=h,g.fillRect(0,0,M,m),g.fillStyle=f,g.textAlign="center",d.forEach(([p,x,_])=>{g.font=x,g.fillText(p,M/2,_)})}),n=new $e;n.position.set(-.4,1.58,e+.14),n.scale.setScalar(2.7),pn.add(n),Li(.2,.3,.1,.03,pe(1447446,.3,.1),0,0,0,{parent:n}),Li(.06,.24,.06,.02,pe(1447446,.3,.1),-.13,.01,.04,{parent:n}),Mt(new Mr(.06,24),pe(14209216,.4),0,.03,.051,{parent:n,cast:!1}),Mt(new ht(.86,.42),pe(16777215,.8,0,{map:t(620,300,"#1c3d6e","#f4e7c4",[["HOLLISTER","bold 76px Georgia",100],["SPEED & CUSTOM","bold 46px Georgia",168],["PARTS BY PHONE","38px Georgia",236]])}),-.4,2.25,e+.075,{cast:!1}),mn.shop=n;const s=new $e;s.position.set(1.12,1.55,e+.08),s.scale.setScalar(1.25),pn.add(s),ze(.24,.34,.012,pe(9067058,.6),0,0,0,{parent:s}),Mt(new ht(.2,.27),pe(16777215,.9,0,{map:t(200,270,"#f4efe2","#222",[["SPEC","bold 34px Georgia",50],["SHEET","bold 34px Georgia",88]])}),0,-.02,.008,{parent:s,cast:!1}),ze(.08,.03,.02,pe(13421772,.2,1),0,.16,.01,{parent:s}),mn.spec=s;const r=Mt(new $t(.34,.025,.25),[pe(15129796),pe(15129796),pe(16777215,.6,0,{map:t(340,250,"#c8202a","#fff3d6",[["SPEEDWAY","bold 52px Georgia",100],["MAIL ORDER PARTS","26px Georgia",150],["1963","bold 34px Georgia",205]])}),pe(15129796),pe(15129796),pe(15129796)],1.98,.975,e+.52,{ry:.2});mn.mail=r;const o=Mt(new $t(.86,.02,.6),pe(16777215,.9,0,{map:t(620,440,"#ece6d6","#222",[["GILMORE GAZETTE","bold 60px Georgia",80],["CARS FOR SALE","bold 52px Georgia",190],["USED CARS · BEATERS · PROJECTS","28px Georgia",260],["classifieds inside","italic 34px Georgia",340]])}),2.62,1.22,e+.3,{rx:1.1,ry:0});mn.classifieds=o;const a=new $e;a.position.set(-2.7,0,e+.55),a.rotation.y=.4,pn.add(a),Li(.34,.44,.16,.03,pe(11740702,.4,.3),0,.22,0,{parent:a}),dn(.025,.12,pe(13421772,.3,.9),.1,.48,0,{parent:a,rz:-.5}),ze(.16,.04,.04,pe(2236962,.5),-.05,.47,0,{parent:a}),mn.gas=a;const c=Mt(new ht(3.3,2.4),new Ot({visible:!1}),-2.6,1.2,e-.1,{cast:!1});mn.drivein=c}const li={x:-.2,z:.6};let Et=null,nr=null,qt=null,ho="",$f="";const rn=document.querySelector("#scene");function xS(){const i=document.createElement("div");i.id="sceneWrap",i.style.position="relative",rn.parentNode.insertBefore(i,rn),i.append(rn),Fn=new Ou({antialias:!0,powerPreference:"high-performance"}),Fn.setPixelRatio(Math.min(devicePixelRatio,2)),Fn.toneMapping=Fa,Fn.localClippingEnabled=!0,Fn.shadowMap.enabled=!0,Fn.shadowMap.type=Ua,Ii=Fn.domElement,Ii.id="garage3d",Ii.setAttribute("aria-hidden","true"),Object.assign(Ii.style,{position:"absolute",pointerEvents:"none",display:"none"}),i.insertBefore(Ii,rn),on=new Yt(50,320/200,.05,600)}function _S(){pn=new os,Gu(pn);const i=new _r(Fn);pn.environment=i.fromScene(new Bu,.04).texture,pn.environmentIntensity=.6,i.dispose(),mS(),nr=new $e,nr.position.set(li.x,0,li.z),nr.rotation.y=.06,pn.add(nr),Et=pS(pn),on.fov=52,on.updateProjectionMatrix(),qt=null,ho="",Na=!0}function vS(i){const e=new Date(1963,5,Math.min(i.day,99)).toLocaleDateString("en-US",{month:"long"}).toUpperCase()+" 1963";return{names:Qa.RIVALS().map(t=>t.name),beaten:i.beaten.slice(),month:e,ad:i.day>=85&&i.day<=94}}function yS(i){const e=i.car,t=e?xo(e):null,n=JSON.stringify(t);if(n===ho)return;if(ho=n,qt&&(nr.remove(qt),qt=null),!t||!ws(t.model)){mn.car=null;return}qt=ns(t.model,t),qt.position.x=-qt.userData.L/2,nr.add(qt),mn.car=qt,su.setFromObject(qt),su.expandByScalar(-.08);const{L:s,W:r}=qt.userData,o=new Pe(new ht(s*1.15,r*1.25),new Ot({map:Za,transparent:!0,depthWrite:!1,toneMapped:!1}));o.rotation.x=-Math.PI/2,o.position.set(s/2,.005,0),o.raycast=()=>{},o.name="shadow",qt.add(o)}const Ai=new an,ca=new I,su=new an,nl=new yr,Jf=new I,il=new I;function MS(i){if(!i||(Ai.setFromObject(i),Ai.isEmpty())||i!==qt&&qt&&(Ai.getCenter(il),nl.origin.copy(on.position),nl.direction.subVectors(il,on.position).normalize(),nl.intersectBox(su,Jf)&&Jf.distanceTo(on.position)<il.distanceTo(on.position)))return null;let e=1e9,t=1e9,n=-1e9,s=-1e9;for(let a=0;a<8;a++){if(ca.set(a&1?Ai.max.x:Ai.min.x,a&2?Ai.max.y:Ai.min.y,a&4?Ai.max.z:Ai.min.z).project(on),ca.z>1)return null;const c=(ca.x+1)*160,l=(1-ca.y)*100;e=Math.min(e,c),n=Math.max(n,c),t=Math.min(t,l),s=Math.max(s,l)}if(e=Math.max(0,e),t=Math.max(16,t),n=Math.min(320,n),s=Math.min(188,s),n-e<1||s-t<1)return null;const r=(e+n)/2,o=(t+s)/2;return n-e<16&&(e=r-8,n=r+8),s-t<14&&(t=o-7,s=o+7),{x:Math.round(e),y:Math.round(t),w:Math.round(n-e),h:Math.round(s-t)}}const gp={};let la=0,is=!1,hi=null,ii=null;const At={yaw:.72,drag:null,dragged:!1,keys:{}};function Qf(i){let e=(At.keys.KeyD||At.keys.KeyE?1:0)-(At.keys.KeyA||At.keys.KeyQ?1:0);for(const c of navigator.getGamepads?navigator.getGamepads():[]){if(!c)continue;const l=c.axes[2]||0;Math.abs(l)>.22&&(e+=l),c.buttons[4]&&c.buttons[4].pressed&&(e-=1),c.buttons[5]&&c.buttons[5].pressed&&(e+=1)}At.yaw+=e*1.3*i;const t=Math.sin(At.yaw),n=Math.cos(At.yaw),s=t>0?(4.6-li.x)/t:t<0?(-4.6-li.x)/t:1e9,r=n>0?(5-li.z)/n:n<0?(-3.6-li.z)/n:1e9,o=Math.min(5.4,Math.min(s,r)-.35);on.position.set(li.x+t*o,1.7,li.z+n*o),on.lookAt(li.x,.8,li.z);const a=Math.min(72,52+Math.max(0,5-o)*14);Math.abs(on.fov-a)>.01&&(on.fov=a,on.updateProjectionMatrix())}rn.addEventListener("pointerdown",i=>{At.drag=i.clientX,At.dragY=i.clientY,At.dragged=!1});addEventListener("pointermove",i=>{if(At.drag===null||!(i.buttons&1)||ii!=="garage"&&ii!=="work"||ii==="work"&&typeof W<"u"&&W.bench)return;const e=i.clientX-At.drag,t=i.clientY-At.dragY;if(!At.dragged&&Math.hypot(e,t)<5)return;At.dragged=!0,At.drag=i.clientX,At.dragY=i.clientY;const n=4/Math.max(300,rn.clientWidth);ii==="work"?Et&&Et.orbit(e*n,t*n):At.yaw-=e*n});rn.addEventListener("wheel",i=>{ii!=="work"||!Et||typeof W<"u"&&W.bench||(i.preventDefault(),Et.zoom(Math.exp(i.deltaY*.0015)))},{passive:!1});addEventListener("pointerup",()=>{At.drag=null});addEventListener("click",i=>{At.dragged&&i.target===rn&&(i.stopImmediatePropagation(),At.dragged=!1)},!0);addEventListener("keydown",i=>{ii==="garage"&&["KeyA","KeyD","KeyQ","KeyE"].includes(i.code)&&(At.keys[i.code]=!0)});addEventListener("keyup",i=>{At.keys[i.code]=!1});addEventListener("blur",()=>{At.keys={}});function xp(i){requestAnimationFrame(xp);const e=Qa.S(),t=e&&!e.intro&&!rn.hidden&&is&&(e.screen==="garage"||e.screen==="drivein"||e.screen==="work"&&e.car)?e.screen:null;if(Ii.style.display=t?"block":"none",rn.classList.toggle("over3d",!!t),ii=t,!t){la=0;return}const n=la?Math.min(.1,(i-la)/1e3):0;la=i;let s=pn,r=on;if(t==="drivein"){if(!hi){hi=eS();const l=new _r(Fn);hi.scene.environment=l.fromScene(new Bu,.04).texture,hi.scene.environmentIntensity=.18,l.dispose()}hi.update(e),s=hi.scene,r=hi.camera}else{const l=vS(e),u=JSON.stringify(l);(!Na||u!==$f)&&(Object.assign(Vr,l),$f=u,_S()),yS(e),t==="work"?Et.update(e,qt,on,n)||Qf(n):(Et&&Et.leave(),Qf(n)),s=pn,r=on}const o=rn.clientWidth,a=rn.clientHeight;Object.assign(Ii.style,{left:rn.offsetLeft+rn.clientLeft+"px",top:rn.offsetTop+rn.clientTop+"px",width:o+"px",height:a+"px"});const c=Fn.getPixelRatio();if((Ii.width!==Math.round(o*c)||Ii.height!==Math.round(a*c))&&Fn.setSize(o,a,!1),Fn.render(s,r),t==="garage")for(const l of Object.keys(mn))gp[l]=MS(mn[l]);t!=="work"&&Et&&Et.clipped&&Et.leave()}window.GARAGE3D={get available(){return is},driveCam:(i,e)=>{hi&&(hi.camera.position.set(...i),hi.camera.lookAt(...e))},get available(){return is},get ready(){return Na&&is&&ii==="garage"},get workReady(){return Na&&is&&ii==="work"},workRect:i=>Et?Et.rect(i):null,workPose:()=>Et?Et.pose:null,_dbg:()=>Et&&Et.dbg(),workOrbit:(i,e,t)=>{Et&&(Et.orbit(i||0,e||0),t&&Et.zoom(t))},workOrb:()=>Et?Et.orb:null,clipped:()=>!!(Et&&Et.clipped),workTargets:()=>Et&&ii==="work"?Et.pose==="chooser"?Da.chooser:Et.pose==="engine"?Da.engine:[]:[],engineName:()=>{let i=null;return qt&&qt.traverse(e=>{["V8","I6","I8","FLAT","F6"].includes(e.name)&&(i=e.name)}),i},get drivein(){return ii==="drivein"},rect:i=>gp[i]||null,_car:()=>qt,yaw:()=>At.yaw,setYaw:i=>{At.yaw=i},shown:()=>ho?JSON.parse(ho):null,look:()=>{const i=Qa.S();return i&&i.car?xo(i.car):null}};window.CARSHOT=i=>is?iS(i):null;window.CARSHOT.w=tu;window.CARSHOT.h=nu;window.CARPAINT={customs:i=>is?Jd(i):[],colours:bM,css:i=>Zr[i]?"#"+Zr[i][0].toString(16).padStart(6,"0"):null,factory:EM};let Zu=!1;try{xS()}catch(i){Zu=!0,console.warn("3D garage off:",i.message),delete window.GARAGE3D,delete window.CARSHOT,delete window.CARPAINT}const SS=typeof BODIES<"u"?Object.keys(BODIES):[];Zu||MM([...new Set([...SS.map(Ts),"police49"])]).then(()=>{is=!0;const i=Qa.S();i&&["spec","classifieds","ladder"].includes(i.screen)&&window.render&&window.render()});Zu||requestAnimationFrame(xp);
