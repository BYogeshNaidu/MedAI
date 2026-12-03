function Hy(t,e){for(var n=0;n<e.length;n++){const i=e[n];if(typeof i!="string"&&!Array.isArray(i)){for(const r in i)if(r!=="default"&&!(r in t)){const s=Object.getOwnPropertyDescriptor(i,r);s&&Object.defineProperty(t,r,s.get?s:{enumerable:!0,get:()=>i[r]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Vy(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Bx={exports:{}},kc={},jx={exports:{}},We={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wo=Symbol.for("react.element"),Gy=Symbol.for("react.portal"),Wy=Symbol.for("react.fragment"),Xy=Symbol.for("react.strict_mode"),qy=Symbol.for("react.profiler"),$y=Symbol.for("react.provider"),Yy=Symbol.for("react.context"),Ky=Symbol.for("react.forward_ref"),Zy=Symbol.for("react.suspense"),Jy=Symbol.for("react.memo"),Qy=Symbol.for("react.lazy"),zp=Symbol.iterator;function eS(t){return t===null||typeof t!="object"?null:(t=zp&&t[zp]||t["@@iterator"],typeof t=="function"?t:null)}var zx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hx=Object.assign,Vx={};function oa(t,e,n){this.props=t,this.context=e,this.refs=Vx,this.updater=n||zx}oa.prototype.isReactComponent={};oa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};oa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Gx(){}Gx.prototype=oa.prototype;function ff(t,e,n){this.props=t,this.context=e,this.refs=Vx,this.updater=n||zx}var pf=ff.prototype=new Gx;pf.constructor=ff;Hx(pf,oa.prototype);pf.isPureReactComponent=!0;var Hp=Array.isArray,Wx=Object.prototype.hasOwnProperty,mf={current:null},Xx={key:!0,ref:!0,__self:!0,__source:!0};function qx(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Wx.call(e,i)&&!Xx.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:wo,type:t,key:s,ref:a,props:r,_owner:mf.current}}function tS(t,e){return{$$typeof:wo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function gf(t){return typeof t=="object"&&t!==null&&t.$$typeof===wo}function nS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Vp=/\/+/g;function xu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?nS(""+t.key):e.toString(36)}function Nl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case wo:case Gy:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+xu(a,0):i,Hp(r)?(n="",t!=null&&(n=t.replace(Vp,"$&/")+"/"),Nl(r,e,n,"",function(u){return u})):r!=null&&(gf(r)&&(r=tS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Vp,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Hp(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+xu(s,o);a+=Nl(s,e,n,l,r)}else if(l=eS(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+xu(s,o++),a+=Nl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Bo(t,e,n){if(t==null)return t;var i=[],r=0;return Nl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function iS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var sn={current:null},Ll={transition:null},rS={ReactCurrentDispatcher:sn,ReactCurrentBatchConfig:Ll,ReactCurrentOwner:mf};function $x(){throw Error("act(...) is not supported in production builds of React.")}We.Children={map:Bo,forEach:function(t,e,n){Bo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Bo(t,function(){e++}),e},toArray:function(t){return Bo(t,function(e){return e})||[]},only:function(t){if(!gf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};We.Component=oa;We.Fragment=Wy;We.Profiler=qy;We.PureComponent=ff;We.StrictMode=Xy;We.Suspense=Zy;We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rS;We.act=$x;We.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Hx({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=mf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Wx.call(e,l)&&!Xx.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:wo,type:t.type,key:r,ref:s,props:i,_owner:a}};We.createContext=function(t){return t={$$typeof:Yy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:$y,_context:t},t.Consumer=t};We.createElement=qx;We.createFactory=function(t){var e=qx.bind(null,t);return e.type=t,e};We.createRef=function(){return{current:null}};We.forwardRef=function(t){return{$$typeof:Ky,render:t}};We.isValidElement=gf;We.lazy=function(t){return{$$typeof:Qy,_payload:{_status:-1,_result:t},_init:iS}};We.memo=function(t,e){return{$$typeof:Jy,type:t,compare:e===void 0?null:e}};We.startTransition=function(t){var e=Ll.transition;Ll.transition={};try{t()}finally{Ll.transition=e}};We.unstable_act=$x;We.useCallback=function(t,e){return sn.current.useCallback(t,e)};We.useContext=function(t){return sn.current.useContext(t)};We.useDebugValue=function(){};We.useDeferredValue=function(t){return sn.current.useDeferredValue(t)};We.useEffect=function(t,e){return sn.current.useEffect(t,e)};We.useId=function(){return sn.current.useId()};We.useImperativeHandle=function(t,e,n){return sn.current.useImperativeHandle(t,e,n)};We.useInsertionEffect=function(t,e){return sn.current.useInsertionEffect(t,e)};We.useLayoutEffect=function(t,e){return sn.current.useLayoutEffect(t,e)};We.useMemo=function(t,e){return sn.current.useMemo(t,e)};We.useReducer=function(t,e,n){return sn.current.useReducer(t,e,n)};We.useRef=function(t){return sn.current.useRef(t)};We.useState=function(t){return sn.current.useState(t)};We.useSyncExternalStore=function(t,e,n){return sn.current.useSyncExternalStore(t,e,n)};We.useTransition=function(){return sn.current.useTransition()};We.version="18.3.1";jx.exports=We;var O=jx.exports;const qs=Vy(O),sS=Hy({__proto__:null,default:qs},[O]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aS=O,oS=Symbol.for("react.element"),lS=Symbol.for("react.fragment"),cS=Object.prototype.hasOwnProperty,uS=aS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,dS={key:!0,ref:!0,__self:!0,__source:!0};function Yx(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)cS.call(e,i)&&!dS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:oS,type:t,key:s,ref:a,props:r,_owner:uS.current}}kc.Fragment=lS;kc.jsx=Yx;kc.jsxs=Yx;Bx.exports=kc;var c=Bx.exports,Cd={},Kx={exports:{}},Tn={},Zx={exports:{}},Jx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(I,Z){var J=I.length;I.push(Z);e:for(;0<J;){var ae=J-1>>>1,fe=I[ae];if(0<r(fe,Z))I[ae]=Z,I[J]=fe,J=ae;else break e}}function n(I){return I.length===0?null:I[0]}function i(I){if(I.length===0)return null;var Z=I[0],J=I.pop();if(J!==Z){I[0]=J;e:for(var ae=0,fe=I.length,De=fe>>>1;ae<De;){var $=2*(ae+1)-1,re=I[$],pe=$+1,ie=I[pe];if(0>r(re,J))pe<fe&&0>r(ie,re)?(I[ae]=ie,I[pe]=J,ae=pe):(I[ae]=re,I[$]=J,ae=$);else if(pe<fe&&0>r(ie,J))I[ae]=ie,I[pe]=J,ae=pe;else break e}}return Z}function r(I,Z){var J=I.sortIndex-Z.sortIndex;return J!==0?J:I.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],h=1,f=null,p=3,x=!1,_=!1,y=!1,m=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(I){for(var Z=n(u);Z!==null;){if(Z.callback===null)i(u);else if(Z.startTime<=I)i(u),Z.sortIndex=Z.expirationTime,e(l,Z);else break;Z=n(u)}}function S(I){if(y=!1,v(I),!_)if(n(l)!==null)_=!0,q(R);else{var Z=n(u);Z!==null&&Y(S,Z.startTime-I)}}function R(I,Z){_=!1,y&&(y=!1,d(P),P=-1),x=!0;var J=p;try{for(v(Z),f=n(l);f!==null&&(!(f.expirationTime>Z)||I&&!C());){var ae=f.callback;if(typeof ae=="function"){f.callback=null,p=f.priorityLevel;var fe=ae(f.expirationTime<=Z);Z=t.unstable_now(),typeof fe=="function"?f.callback=fe:f===n(l)&&i(l),v(Z)}else i(l);f=n(l)}if(f!==null)var De=!0;else{var $=n(u);$!==null&&Y(S,$.startTime-Z),De=!1}return De}finally{f=null,p=J,x=!1}}var w=!1,T=null,P=-1,M=5,E=-1;function C(){return!(t.unstable_now()-E<M)}function H(){if(T!==null){var I=t.unstable_now();E=I;var Z=!0;try{Z=T(!0,I)}finally{Z?B():(w=!1,T=null)}}else w=!1}var B;if(typeof g=="function")B=function(){g(H)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,K=X.port2;X.port1.onmessage=H,B=function(){K.postMessage(null)}}else B=function(){m(H,0)};function q(I){T=I,w||(w=!0,B())}function Y(I,Z){P=m(function(){I(t.unstable_now())},Z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(I){I.callback=null},t.unstable_continueExecution=function(){_||x||(_=!0,q(R))},t.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<I?Math.floor(1e3/I):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(I){switch(p){case 1:case 2:case 3:var Z=3;break;default:Z=p}var J=p;p=Z;try{return I()}finally{p=J}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(I,Z){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var J=p;p=I;try{return Z()}finally{p=J}},t.unstable_scheduleCallback=function(I,Z,J){var ae=t.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?ae+J:ae):J=ae,I){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=J+fe,I={id:h++,callback:Z,priorityLevel:I,startTime:J,expirationTime:fe,sortIndex:-1},J>ae?(I.sortIndex=J,e(u,I),n(l)===null&&I===n(u)&&(y?(d(P),P=-1):y=!0,Y(S,J-ae))):(I.sortIndex=fe,e(l,I),_||x||(_=!0,q(R))),I},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(I){var Z=p;return function(){var J=p;p=Z;try{return I.apply(this,arguments)}finally{p=J}}}})(Jx);Zx.exports=Jx;var hS=Zx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fS=O,bn=hS;function oe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Qx=new Set,eo={};function ts(t,e){$s(t,e),$s(t+"Capture",e)}function $s(t,e){for(eo[t]=e,t=0;t<e.length;t++)Qx.add(e[t])}var Ai=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pd=Object.prototype.hasOwnProperty,pS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Gp={},Wp={};function mS(t){return Pd.call(Wp,t)?!0:Pd.call(Gp,t)?!1:pS.test(t)?Wp[t]=!0:(Gp[t]=!0,!1)}function gS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function xS(t,e,n,i){if(e===null||typeof e>"u"||gS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function an(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Vt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Vt[t]=new an(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Vt[e]=new an(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Vt[t]=new an(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Vt[t]=new an(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Vt[t]=new an(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Vt[t]=new an(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Vt[t]=new an(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Vt[t]=new an(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Vt[t]=new an(t,5,!1,t.toLowerCase(),null,!1,!1)});var xf=/[\-:]([a-z])/g;function vf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(xf,vf);Vt[e]=new an(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(xf,vf);Vt[e]=new an(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(xf,vf);Vt[e]=new an(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Vt[t]=new an(t,1,!1,t.toLowerCase(),null,!1,!1)});Vt.xlinkHref=new an("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Vt[t]=new an(t,1,!1,t.toLowerCase(),null,!0,!0)});function _f(t,e,n,i){var r=Vt.hasOwnProperty(e)?Vt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(xS(e,n,r,i)&&(n=null),i||r===null?mS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Li=fS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,jo=Symbol.for("react.element"),ws=Symbol.for("react.portal"),bs=Symbol.for("react.fragment"),yf=Symbol.for("react.strict_mode"),Nd=Symbol.for("react.profiler"),e0=Symbol.for("react.provider"),t0=Symbol.for("react.context"),Sf=Symbol.for("react.forward_ref"),Ld=Symbol.for("react.suspense"),Dd=Symbol.for("react.suspense_list"),Ef=Symbol.for("react.memo"),Hi=Symbol.for("react.lazy"),n0=Symbol.for("react.offscreen"),Xp=Symbol.iterator;function va(t){return t===null||typeof t!="object"?null:(t=Xp&&t[Xp]||t["@@iterator"],typeof t=="function"?t:null)}var xt=Object.assign,vu;function Oa(t){if(vu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);vu=e&&e[1]||""}return`
`+vu+t}var _u=!1;function yu(t,e){if(!t||_u)return"";_u=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{_u=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Oa(t):""}function vS(t){switch(t.tag){case 5:return Oa(t.type);case 16:return Oa("Lazy");case 13:return Oa("Suspense");case 19:return Oa("SuspenseList");case 0:case 2:case 15:return t=yu(t.type,!1),t;case 11:return t=yu(t.type.render,!1),t;case 1:return t=yu(t.type,!0),t;default:return""}}function Id(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case bs:return"Fragment";case ws:return"Portal";case Nd:return"Profiler";case yf:return"StrictMode";case Ld:return"Suspense";case Dd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case t0:return(t.displayName||"Context")+".Consumer";case e0:return(t._context.displayName||"Context")+".Provider";case Sf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ef:return e=t.displayName||null,e!==null?e:Id(t.type)||"Memo";case Hi:e=t._payload,t=t._init;try{return Id(t(e))}catch{}}return null}function _S(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Id(e);case 8:return e===yf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ur(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function i0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function yS(t){var e=i0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function zo(t){t._valueTracker||(t._valueTracker=yS(t))}function r0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=i0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ec(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ud(t,e){var n=e.checked;return xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function qp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=ur(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function s0(t,e){e=e.checked,e!=null&&_f(t,"checked",e,!1)}function Od(t,e){s0(t,e);var n=ur(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Fd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Fd(t,e.type,ur(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function $p(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Fd(t,e,n){(e!=="number"||ec(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Fa=Array.isArray;function ks(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+ur(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function kd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(oe(91));return xt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Yp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(oe(92));if(Fa(n)){if(1<n.length)throw Error(oe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:ur(n)}}function a0(t,e){var n=ur(e.value),i=ur(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Kp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function o0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?o0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ho,l0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ho=Ho||document.createElement("div"),Ho.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ho.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function to(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ha={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},SS=["Webkit","ms","Moz","O"];Object.keys(Ha).forEach(function(t){SS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ha[e]=Ha[t]})});function c0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ha.hasOwnProperty(t)&&Ha[t]?(""+e).trim():e+"px"}function u0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=c0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var ES=xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function jd(t,e){if(e){if(ES[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(oe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(oe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(oe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(oe(62))}}function zd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hd=null;function Mf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Vd=null,Bs=null,js=null;function Zp(t){if(t=Ao(t)){if(typeof Vd!="function")throw Error(oe(280));var e=t.stateNode;e&&(e=Vc(e),Vd(t.stateNode,t.type,e))}}function d0(t){Bs?js?js.push(t):js=[t]:Bs=t}function h0(){if(Bs){var t=Bs,e=js;if(js=Bs=null,Zp(t),e)for(t=0;t<e.length;t++)Zp(e[t])}}function f0(t,e){return t(e)}function p0(){}var Su=!1;function m0(t,e,n){if(Su)return t(e,n);Su=!0;try{return f0(t,e,n)}finally{Su=!1,(Bs!==null||js!==null)&&(p0(),h0())}}function no(t,e){var n=t.stateNode;if(n===null)return null;var i=Vc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(oe(231,e,typeof n));return n}var Gd=!1;if(Ai)try{var _a={};Object.defineProperty(_a,"passive",{get:function(){Gd=!0}}),window.addEventListener("test",_a,_a),window.removeEventListener("test",_a,_a)}catch{Gd=!1}function MS(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var Va=!1,tc=null,nc=!1,Wd=null,wS={onError:function(t){Va=!0,tc=t}};function bS(t,e,n,i,r,s,a,o,l){Va=!1,tc=null,MS.apply(wS,arguments)}function TS(t,e,n,i,r,s,a,o,l){if(bS.apply(this,arguments),Va){if(Va){var u=tc;Va=!1,tc=null}else throw Error(oe(198));nc||(nc=!0,Wd=u)}}function ns(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function g0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Jp(t){if(ns(t)!==t)throw Error(oe(188))}function AS(t){var e=t.alternate;if(!e){if(e=ns(t),e===null)throw Error(oe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Jp(r),t;if(s===i)return Jp(r),e;s=s.sibling}throw Error(oe(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(oe(189))}}if(n.alternate!==i)throw Error(oe(190))}if(n.tag!==3)throw Error(oe(188));return n.stateNode.current===n?t:e}function x0(t){return t=AS(t),t!==null?v0(t):null}function v0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=v0(t);if(e!==null)return e;t=t.sibling}return null}var _0=bn.unstable_scheduleCallback,Qp=bn.unstable_cancelCallback,RS=bn.unstable_shouldYield,CS=bn.unstable_requestPaint,Et=bn.unstable_now,PS=bn.unstable_getCurrentPriorityLevel,wf=bn.unstable_ImmediatePriority,y0=bn.unstable_UserBlockingPriority,ic=bn.unstable_NormalPriority,NS=bn.unstable_LowPriority,S0=bn.unstable_IdlePriority,Bc=null,ci=null;function LS(t){if(ci&&typeof ci.onCommitFiberRoot=="function")try{ci.onCommitFiberRoot(Bc,t,void 0,(t.current.flags&128)===128)}catch{}}var ei=Math.clz32?Math.clz32:US,DS=Math.log,IS=Math.LN2;function US(t){return t>>>=0,t===0?32:31-(DS(t)/IS|0)|0}var Vo=64,Go=4194304;function ka(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function rc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=ka(o):(s&=a,s!==0&&(i=ka(s)))}else a=n&~r,a!==0?i=ka(a):s!==0&&(i=ka(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ei(e),r=1<<n,i|=t[n],e&=~r;return i}function OS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function FS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-ei(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=OS(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Xd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function E0(){var t=Vo;return Vo<<=1,!(Vo&4194240)&&(Vo=64),t}function Eu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function bo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ei(e),t[e]=n}function kS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ei(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function bf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ei(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var rt=0;function M0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var w0,Tf,b0,T0,A0,qd=!1,Wo=[],Ji=null,Qi=null,er=null,io=new Map,ro=new Map,Wi=[],BS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function em(t,e){switch(t){case"focusin":case"focusout":Ji=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":io.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ro.delete(e.pointerId)}}function ya(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ao(e),e!==null&&Tf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function jS(t,e,n,i,r){switch(e){case"focusin":return Ji=ya(Ji,t,e,n,i,r),!0;case"dragenter":return Qi=ya(Qi,t,e,n,i,r),!0;case"mouseover":return er=ya(er,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return io.set(s,ya(io.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ro.set(s,ya(ro.get(s)||null,t,e,n,i,r)),!0}return!1}function R0(t){var e=Ir(t.target);if(e!==null){var n=ns(e);if(n!==null){if(e=n.tag,e===13){if(e=g0(n),e!==null){t.blockedOn=e,A0(t.priority,function(){b0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Dl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=$d(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Hd=i,n.target.dispatchEvent(i),Hd=null}else return e=Ao(n),e!==null&&Tf(e),t.blockedOn=n,!1;e.shift()}return!0}function tm(t,e,n){Dl(t)&&n.delete(e)}function zS(){qd=!1,Ji!==null&&Dl(Ji)&&(Ji=null),Qi!==null&&Dl(Qi)&&(Qi=null),er!==null&&Dl(er)&&(er=null),io.forEach(tm),ro.forEach(tm)}function Sa(t,e){t.blockedOn===e&&(t.blockedOn=null,qd||(qd=!0,bn.unstable_scheduleCallback(bn.unstable_NormalPriority,zS)))}function so(t){function e(r){return Sa(r,t)}if(0<Wo.length){Sa(Wo[0],t);for(var n=1;n<Wo.length;n++){var i=Wo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ji!==null&&Sa(Ji,t),Qi!==null&&Sa(Qi,t),er!==null&&Sa(er,t),io.forEach(e),ro.forEach(e),n=0;n<Wi.length;n++)i=Wi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Wi.length&&(n=Wi[0],n.blockedOn===null);)R0(n),n.blockedOn===null&&Wi.shift()}var zs=Li.ReactCurrentBatchConfig,sc=!0;function HS(t,e,n,i){var r=rt,s=zs.transition;zs.transition=null;try{rt=1,Af(t,e,n,i)}finally{rt=r,zs.transition=s}}function VS(t,e,n,i){var r=rt,s=zs.transition;zs.transition=null;try{rt=4,Af(t,e,n,i)}finally{rt=r,zs.transition=s}}function Af(t,e,n,i){if(sc){var r=$d(t,e,n,i);if(r===null)Lu(t,e,i,ac,n),em(t,i);else if(jS(r,t,e,n,i))i.stopPropagation();else if(em(t,i),e&4&&-1<BS.indexOf(t)){for(;r!==null;){var s=Ao(r);if(s!==null&&w0(s),s=$d(t,e,n,i),s===null&&Lu(t,e,i,ac,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Lu(t,e,i,null,n)}}var ac=null;function $d(t,e,n,i){if(ac=null,t=Mf(i),t=Ir(t),t!==null)if(e=ns(t),e===null)t=null;else if(n=e.tag,n===13){if(t=g0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ac=t,null}function C0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(PS()){case wf:return 1;case y0:return 4;case ic:case NS:return 16;case S0:return 536870912;default:return 16}default:return 16}}var Yi=null,Rf=null,Il=null;function P0(){if(Il)return Il;var t,e=Rf,n=e.length,i,r="value"in Yi?Yi.value:Yi.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Il=r.slice(t,1<i?1-i:void 0)}function Ul(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xo(){return!0}function nm(){return!1}function An(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xo:nm,this.isPropagationStopped=nm,this}return xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xo)},persist:function(){},isPersistent:Xo}),e}var la={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cf=An(la),To=xt({},la,{view:0,detail:0}),GS=An(To),Mu,wu,Ea,jc=xt({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ea&&(Ea&&t.type==="mousemove"?(Mu=t.screenX-Ea.screenX,wu=t.screenY-Ea.screenY):wu=Mu=0,Ea=t),Mu)},movementY:function(t){return"movementY"in t?t.movementY:wu}}),im=An(jc),WS=xt({},jc,{dataTransfer:0}),XS=An(WS),qS=xt({},To,{relatedTarget:0}),bu=An(qS),$S=xt({},la,{animationName:0,elapsedTime:0,pseudoElement:0}),YS=An($S),KS=xt({},la,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ZS=An(KS),JS=xt({},la,{data:0}),rm=An(JS),QS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},e1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},t1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function n1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=t1[t])?!!e[t]:!1}function Pf(){return n1}var i1=xt({},To,{key:function(t){if(t.key){var e=QS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ul(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?e1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pf,charCode:function(t){return t.type==="keypress"?Ul(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ul(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),r1=An(i1),s1=xt({},jc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sm=An(s1),a1=xt({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pf}),o1=An(a1),l1=xt({},la,{propertyName:0,elapsedTime:0,pseudoElement:0}),c1=An(l1),u1=xt({},jc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),d1=An(u1),h1=[9,13,27,32],Nf=Ai&&"CompositionEvent"in window,Ga=null;Ai&&"documentMode"in document&&(Ga=document.documentMode);var f1=Ai&&"TextEvent"in window&&!Ga,N0=Ai&&(!Nf||Ga&&8<Ga&&11>=Ga),am=" ",om=!1;function L0(t,e){switch(t){case"keyup":return h1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function D0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ts=!1;function p1(t,e){switch(t){case"compositionend":return D0(e);case"keypress":return e.which!==32?null:(om=!0,am);case"textInput":return t=e.data,t===am&&om?null:t;default:return null}}function m1(t,e){if(Ts)return t==="compositionend"||!Nf&&L0(t,e)?(t=P0(),Il=Rf=Yi=null,Ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return N0&&e.locale!=="ko"?null:e.data;default:return null}}var g1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!g1[t.type]:e==="textarea"}function I0(t,e,n,i){d0(i),e=oc(e,"onChange"),0<e.length&&(n=new Cf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Wa=null,ao=null;function x1(t){W0(t,0)}function zc(t){var e=Cs(t);if(r0(e))return t}function v1(t,e){if(t==="change")return e}var U0=!1;if(Ai){var Tu;if(Ai){var Au="oninput"in document;if(!Au){var cm=document.createElement("div");cm.setAttribute("oninput","return;"),Au=typeof cm.oninput=="function"}Tu=Au}else Tu=!1;U0=Tu&&(!document.documentMode||9<document.documentMode)}function um(){Wa&&(Wa.detachEvent("onpropertychange",O0),ao=Wa=null)}function O0(t){if(t.propertyName==="value"&&zc(ao)){var e=[];I0(e,ao,t,Mf(t)),m0(x1,e)}}function _1(t,e,n){t==="focusin"?(um(),Wa=e,ao=n,Wa.attachEvent("onpropertychange",O0)):t==="focusout"&&um()}function y1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zc(ao)}function S1(t,e){if(t==="click")return zc(e)}function E1(t,e){if(t==="input"||t==="change")return zc(e)}function M1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ni=typeof Object.is=="function"?Object.is:M1;function oo(t,e){if(ni(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Pd.call(e,r)||!ni(t[r],e[r]))return!1}return!0}function dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hm(t,e){var n=dm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=dm(n)}}function F0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?F0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function k0(){for(var t=window,e=ec();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ec(t.document)}return e}function Lf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function w1(t){var e=k0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&F0(n.ownerDocument.documentElement,n)){if(i!==null&&Lf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=hm(n,s);var a=hm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var b1=Ai&&"documentMode"in document&&11>=document.documentMode,As=null,Yd=null,Xa=null,Kd=!1;function fm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kd||As==null||As!==ec(i)||(i=As,"selectionStart"in i&&Lf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Xa&&oo(Xa,i)||(Xa=i,i=oc(Yd,"onSelect"),0<i.length&&(e=new Cf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=As)))}function qo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Rs={animationend:qo("Animation","AnimationEnd"),animationiteration:qo("Animation","AnimationIteration"),animationstart:qo("Animation","AnimationStart"),transitionend:qo("Transition","TransitionEnd")},Ru={},B0={};Ai&&(B0=document.createElement("div").style,"AnimationEvent"in window||(delete Rs.animationend.animation,delete Rs.animationiteration.animation,delete Rs.animationstart.animation),"TransitionEvent"in window||delete Rs.transitionend.transition);function Hc(t){if(Ru[t])return Ru[t];if(!Rs[t])return t;var e=Rs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in B0)return Ru[t]=e[n];return t}var j0=Hc("animationend"),z0=Hc("animationiteration"),H0=Hc("animationstart"),V0=Hc("transitionend"),G0=new Map,pm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(t,e){G0.set(t,e),ts(e,[t])}for(var Cu=0;Cu<pm.length;Cu++){var Pu=pm[Cu],T1=Pu.toLowerCase(),A1=Pu[0].toUpperCase()+Pu.slice(1);mr(T1,"on"+A1)}mr(j0,"onAnimationEnd");mr(z0,"onAnimationIteration");mr(H0,"onAnimationStart");mr("dblclick","onDoubleClick");mr("focusin","onFocus");mr("focusout","onBlur");mr(V0,"onTransitionEnd");$s("onMouseEnter",["mouseout","mouseover"]);$s("onMouseLeave",["mouseout","mouseover"]);$s("onPointerEnter",["pointerout","pointerover"]);$s("onPointerLeave",["pointerout","pointerover"]);ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ba="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),R1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ba));function mm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,TS(i,e,void 0,t),t.currentTarget=null}function W0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;mm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;mm(r,o,u),s=l}}}if(nc)throw t=Wd,nc=!1,Wd=null,t}function lt(t,e){var n=e[th];n===void 0&&(n=e[th]=new Set);var i=t+"__bubble";n.has(i)||(X0(e,t,2,!1),n.add(i))}function Nu(t,e,n){var i=0;e&&(i|=4),X0(n,t,i,e)}var $o="_reactListening"+Math.random().toString(36).slice(2);function lo(t){if(!t[$o]){t[$o]=!0,Qx.forEach(function(n){n!=="selectionchange"&&(R1.has(n)||Nu(n,!1,t),Nu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[$o]||(e[$o]=!0,Nu("selectionchange",!1,e))}}function X0(t,e,n,i){switch(C0(e)){case 1:var r=HS;break;case 4:r=VS;break;default:r=Af}n=r.bind(null,e,n,t),r=void 0,!Gd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Lu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Ir(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}m0(function(){var u=s,h=Mf(n),f=[];e:{var p=G0.get(t);if(p!==void 0){var x=Cf,_=t;switch(t){case"keypress":if(Ul(n)===0)break e;case"keydown":case"keyup":x=r1;break;case"focusin":_="focus",x=bu;break;case"focusout":_="blur",x=bu;break;case"beforeblur":case"afterblur":x=bu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=XS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=o1;break;case j0:case z0:case H0:x=YS;break;case V0:x=c1;break;case"scroll":x=GS;break;case"wheel":x=d1;break;case"copy":case"cut":case"paste":x=ZS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=sm}var y=(e&4)!==0,m=!y&&t==="scroll",d=y?p!==null?p+"Capture":null:p;y=[];for(var g=u,v;g!==null;){v=g;var S=v.stateNode;if(v.tag===5&&S!==null&&(v=S,d!==null&&(S=no(g,d),S!=null&&y.push(co(g,S,v)))),m)break;g=g.return}0<y.length&&(p=new x(p,_,null,n,h),f.push({event:p,listeners:y}))}}if(!(e&7)){e:{if(p=t==="mouseover"||t==="pointerover",x=t==="mouseout"||t==="pointerout",p&&n!==Hd&&(_=n.relatedTarget||n.fromElement)&&(Ir(_)||_[Ri]))break e;if((x||p)&&(p=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,x?(_=n.relatedTarget||n.toElement,x=u,_=_?Ir(_):null,_!==null&&(m=ns(_),_!==m||_.tag!==5&&_.tag!==6)&&(_=null)):(x=null,_=u),x!==_)){if(y=im,S="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=sm,S="onPointerLeave",d="onPointerEnter",g="pointer"),m=x==null?p:Cs(x),v=_==null?p:Cs(_),p=new y(S,g+"leave",x,n,h),p.target=m,p.relatedTarget=v,S=null,Ir(h)===u&&(y=new y(d,g+"enter",_,n,h),y.target=v,y.relatedTarget=m,S=y),m=S,x&&_)t:{for(y=x,d=_,g=0,v=y;v;v=ss(v))g++;for(v=0,S=d;S;S=ss(S))v++;for(;0<g-v;)y=ss(y),g--;for(;0<v-g;)d=ss(d),v--;for(;g--;){if(y===d||d!==null&&y===d.alternate)break t;y=ss(y),d=ss(d)}y=null}else y=null;x!==null&&gm(f,p,x,y,!1),_!==null&&m!==null&&gm(f,m,_,y,!0)}}e:{if(p=u?Cs(u):window,x=p.nodeName&&p.nodeName.toLowerCase(),x==="select"||x==="input"&&p.type==="file")var R=v1;else if(lm(p))if(U0)R=E1;else{R=y1;var w=_1}else(x=p.nodeName)&&x.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(R=S1);if(R&&(R=R(t,u))){I0(f,R,n,h);break e}w&&w(t,p,u),t==="focusout"&&(w=p._wrapperState)&&w.controlled&&p.type==="number"&&Fd(p,"number",p.value)}switch(w=u?Cs(u):window,t){case"focusin":(lm(w)||w.contentEditable==="true")&&(As=w,Yd=u,Xa=null);break;case"focusout":Xa=Yd=As=null;break;case"mousedown":Kd=!0;break;case"contextmenu":case"mouseup":case"dragend":Kd=!1,fm(f,n,h);break;case"selectionchange":if(b1)break;case"keydown":case"keyup":fm(f,n,h)}var T;if(Nf)e:{switch(t){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Ts?L0(t,n)&&(P="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(N0&&n.locale!=="ko"&&(Ts||P!=="onCompositionStart"?P==="onCompositionEnd"&&Ts&&(T=P0()):(Yi=h,Rf="value"in Yi?Yi.value:Yi.textContent,Ts=!0)),w=oc(u,P),0<w.length&&(P=new rm(P,t,null,n,h),f.push({event:P,listeners:w}),T?P.data=T:(T=D0(n),T!==null&&(P.data=T)))),(T=f1?p1(t,n):m1(t,n))&&(u=oc(u,"onBeforeInput"),0<u.length&&(h=new rm("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:u}),h.data=T))}W0(f,e)})}function co(t,e,n){return{instance:t,listener:e,currentTarget:n}}function oc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=no(t,n),s!=null&&i.unshift(co(t,s,r)),s=no(t,e),s!=null&&i.push(co(t,s,r))),t=t.return}return i}function ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function gm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=no(n,s),l!=null&&a.unshift(co(n,l,o))):r||(l=no(n,s),l!=null&&a.push(co(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var C1=/\r\n?/g,P1=/\u0000|\uFFFD/g;function xm(t){return(typeof t=="string"?t:""+t).replace(C1,`
`).replace(P1,"")}function Yo(t,e,n){if(e=xm(e),xm(t)!==e&&n)throw Error(oe(425))}function lc(){}var Zd=null,Jd=null;function Qd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var eh=typeof setTimeout=="function"?setTimeout:void 0,N1=typeof clearTimeout=="function"?clearTimeout:void 0,vm=typeof Promise=="function"?Promise:void 0,L1=typeof queueMicrotask=="function"?queueMicrotask:typeof vm<"u"?function(t){return vm.resolve(null).then(t).catch(D1)}:eh;function D1(t){setTimeout(function(){throw t})}function Du(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),so(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);so(e)}function tr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function _m(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ca=Math.random().toString(36).slice(2),li="__reactFiber$"+ca,uo="__reactProps$"+ca,Ri="__reactContainer$"+ca,th="__reactEvents$"+ca,I1="__reactListeners$"+ca,U1="__reactHandles$"+ca;function Ir(t){var e=t[li];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ri]||n[li]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=_m(t);t!==null;){if(n=t[li])return n;t=_m(t)}return e}t=n,n=t.parentNode}return null}function Ao(t){return t=t[li]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Cs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(oe(33))}function Vc(t){return t[uo]||null}var nh=[],Ps=-1;function gr(t){return{current:t}}function ut(t){0>Ps||(t.current=nh[Ps],nh[Ps]=null,Ps--)}function ot(t,e){Ps++,nh[Ps]=t.current,t.current=e}var dr={},Jt=gr(dr),hn=gr(!1),Gr=dr;function Ys(t,e){var n=t.type.contextTypes;if(!n)return dr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function fn(t){return t=t.childContextTypes,t!=null}function cc(){ut(hn),ut(Jt)}function ym(t,e,n){if(Jt.current!==dr)throw Error(oe(168));ot(Jt,e),ot(hn,n)}function q0(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(oe(108,_S(t)||"Unknown",r));return xt({},n,i)}function uc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||dr,Gr=Jt.current,ot(Jt,t),ot(hn,hn.current),!0}function Sm(t,e,n){var i=t.stateNode;if(!i)throw Error(oe(169));n?(t=q0(t,e,Gr),i.__reactInternalMemoizedMergedChildContext=t,ut(hn),ut(Jt),ot(Jt,t)):ut(hn),ot(hn,n)}var Si=null,Gc=!1,Iu=!1;function $0(t){Si===null?Si=[t]:Si.push(t)}function O1(t){Gc=!0,$0(t)}function xr(){if(!Iu&&Si!==null){Iu=!0;var t=0,e=rt;try{var n=Si;for(rt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Si=null,Gc=!1}catch(r){throw Si!==null&&(Si=Si.slice(t+1)),_0(wf,xr),r}finally{rt=e,Iu=!1}}return null}var Ns=[],Ls=0,dc=null,hc=0,Nn=[],Ln=0,Wr=null,Ei=1,Mi="";function Cr(t,e){Ns[Ls++]=hc,Ns[Ls++]=dc,dc=t,hc=e}function Y0(t,e,n){Nn[Ln++]=Ei,Nn[Ln++]=Mi,Nn[Ln++]=Wr,Wr=t;var i=Ei;t=Mi;var r=32-ei(i)-1;i&=~(1<<r),n+=1;var s=32-ei(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Ei=1<<32-ei(e)+r|n<<r|i,Mi=s+t}else Ei=1<<s|n<<r|i,Mi=t}function Df(t){t.return!==null&&(Cr(t,1),Y0(t,1,0))}function If(t){for(;t===dc;)dc=Ns[--Ls],Ns[Ls]=null,hc=Ns[--Ls],Ns[Ls]=null;for(;t===Wr;)Wr=Nn[--Ln],Nn[Ln]=null,Mi=Nn[--Ln],Nn[Ln]=null,Ei=Nn[--Ln],Nn[Ln]=null}var Mn=null,En=null,dt=!1,$n=null;function K0(t,e){var n=In(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Em(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Mn=t,En=tr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Mn=t,En=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Wr!==null?{id:Ei,overflow:Mi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=In(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Mn=t,En=null,!0):!1;default:return!1}}function ih(t){return(t.mode&1)!==0&&(t.flags&128)===0}function rh(t){if(dt){var e=En;if(e){var n=e;if(!Em(t,e)){if(ih(t))throw Error(oe(418));e=tr(n.nextSibling);var i=Mn;e&&Em(t,e)?K0(i,n):(t.flags=t.flags&-4097|2,dt=!1,Mn=t)}}else{if(ih(t))throw Error(oe(418));t.flags=t.flags&-4097|2,dt=!1,Mn=t}}}function Mm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Mn=t}function Ko(t){if(t!==Mn)return!1;if(!dt)return Mm(t),dt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Qd(t.type,t.memoizedProps)),e&&(e=En)){if(ih(t))throw Z0(),Error(oe(418));for(;e;)K0(t,e),e=tr(e.nextSibling)}if(Mm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(oe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){En=tr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}En=null}}else En=Mn?tr(t.stateNode.nextSibling):null;return!0}function Z0(){for(var t=En;t;)t=tr(t.nextSibling)}function Ks(){En=Mn=null,dt=!1}function Uf(t){$n===null?$n=[t]:$n.push(t)}var F1=Li.ReactCurrentBatchConfig;function Ma(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(oe(309));var i=n.stateNode}if(!i)throw Error(oe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(oe(284));if(!n._owner)throw Error(oe(290,t))}return t}function Zo(t,e){throw t=Object.prototype.toString.call(e),Error(oe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function wm(t){var e=t._init;return e(t._payload)}function J0(t){function e(d,g){if(t){var v=d.deletions;v===null?(d.deletions=[g],d.flags|=16):v.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=sr(d,g),d.index=0,d.sibling=null,d}function s(d,g,v){return d.index=v,t?(v=d.alternate,v!==null?(v=v.index,v<g?(d.flags|=2,g):v):(d.flags|=2,g)):(d.flags|=1048576,g)}function a(d){return t&&d.alternate===null&&(d.flags|=2),d}function o(d,g,v,S){return g===null||g.tag!==6?(g=zu(v,d.mode,S),g.return=d,g):(g=r(g,v),g.return=d,g)}function l(d,g,v,S){var R=v.type;return R===bs?h(d,g,v.props.children,S,v.key):g!==null&&(g.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Hi&&wm(R)===g.type)?(S=r(g,v.props),S.ref=Ma(d,g,v),S.return=d,S):(S=Hl(v.type,v.key,v.props,null,d.mode,S),S.ref=Ma(d,g,v),S.return=d,S)}function u(d,g,v,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=Hu(v,d.mode,S),g.return=d,g):(g=r(g,v.children||[]),g.return=d,g)}function h(d,g,v,S,R){return g===null||g.tag!==7?(g=zr(v,d.mode,S,R),g.return=d,g):(g=r(g,v),g.return=d,g)}function f(d,g,v){if(typeof g=="string"&&g!==""||typeof g=="number")return g=zu(""+g,d.mode,v),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case jo:return v=Hl(g.type,g.key,g.props,null,d.mode,v),v.ref=Ma(d,null,g),v.return=d,v;case ws:return g=Hu(g,d.mode,v),g.return=d,g;case Hi:var S=g._init;return f(d,S(g._payload),v)}if(Fa(g)||va(g))return g=zr(g,d.mode,v,null),g.return=d,g;Zo(d,g)}return null}function p(d,g,v,S){var R=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return R!==null?null:o(d,g,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case jo:return v.key===R?l(d,g,v,S):null;case ws:return v.key===R?u(d,g,v,S):null;case Hi:return R=v._init,p(d,g,R(v._payload),S)}if(Fa(v)||va(v))return R!==null?null:h(d,g,v,S,null);Zo(d,v)}return null}function x(d,g,v,S,R){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(v)||null,o(g,d,""+S,R);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case jo:return d=d.get(S.key===null?v:S.key)||null,l(g,d,S,R);case ws:return d=d.get(S.key===null?v:S.key)||null,u(g,d,S,R);case Hi:var w=S._init;return x(d,g,v,w(S._payload),R)}if(Fa(S)||va(S))return d=d.get(v)||null,h(g,d,S,R,null);Zo(g,S)}return null}function _(d,g,v,S){for(var R=null,w=null,T=g,P=g=0,M=null;T!==null&&P<v.length;P++){T.index>P?(M=T,T=null):M=T.sibling;var E=p(d,T,v[P],S);if(E===null){T===null&&(T=M);break}t&&T&&E.alternate===null&&e(d,T),g=s(E,g,P),w===null?R=E:w.sibling=E,w=E,T=M}if(P===v.length)return n(d,T),dt&&Cr(d,P),R;if(T===null){for(;P<v.length;P++)T=f(d,v[P],S),T!==null&&(g=s(T,g,P),w===null?R=T:w.sibling=T,w=T);return dt&&Cr(d,P),R}for(T=i(d,T);P<v.length;P++)M=x(T,d,P,v[P],S),M!==null&&(t&&M.alternate!==null&&T.delete(M.key===null?P:M.key),g=s(M,g,P),w===null?R=M:w.sibling=M,w=M);return t&&T.forEach(function(C){return e(d,C)}),dt&&Cr(d,P),R}function y(d,g,v,S){var R=va(v);if(typeof R!="function")throw Error(oe(150));if(v=R.call(v),v==null)throw Error(oe(151));for(var w=R=null,T=g,P=g=0,M=null,E=v.next();T!==null&&!E.done;P++,E=v.next()){T.index>P?(M=T,T=null):M=T.sibling;var C=p(d,T,E.value,S);if(C===null){T===null&&(T=M);break}t&&T&&C.alternate===null&&e(d,T),g=s(C,g,P),w===null?R=C:w.sibling=C,w=C,T=M}if(E.done)return n(d,T),dt&&Cr(d,P),R;if(T===null){for(;!E.done;P++,E=v.next())E=f(d,E.value,S),E!==null&&(g=s(E,g,P),w===null?R=E:w.sibling=E,w=E);return dt&&Cr(d,P),R}for(T=i(d,T);!E.done;P++,E=v.next())E=x(T,d,P,E.value,S),E!==null&&(t&&E.alternate!==null&&T.delete(E.key===null?P:E.key),g=s(E,g,P),w===null?R=E:w.sibling=E,w=E);return t&&T.forEach(function(H){return e(d,H)}),dt&&Cr(d,P),R}function m(d,g,v,S){if(typeof v=="object"&&v!==null&&v.type===bs&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case jo:e:{for(var R=v.key,w=g;w!==null;){if(w.key===R){if(R=v.type,R===bs){if(w.tag===7){n(d,w.sibling),g=r(w,v.props.children),g.return=d,d=g;break e}}else if(w.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Hi&&wm(R)===w.type){n(d,w.sibling),g=r(w,v.props),g.ref=Ma(d,w,v),g.return=d,d=g;break e}n(d,w);break}else e(d,w);w=w.sibling}v.type===bs?(g=zr(v.props.children,d.mode,S,v.key),g.return=d,d=g):(S=Hl(v.type,v.key,v.props,null,d.mode,S),S.ref=Ma(d,g,v),S.return=d,d=S)}return a(d);case ws:e:{for(w=v.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){n(d,g.sibling),g=r(g,v.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=Hu(v,d.mode,S),g.return=d,d=g}return a(d);case Hi:return w=v._init,m(d,g,w(v._payload),S)}if(Fa(v))return _(d,g,v,S);if(va(v))return y(d,g,v,S);Zo(d,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,g!==null&&g.tag===6?(n(d,g.sibling),g=r(g,v),g.return=d,d=g):(n(d,g),g=zu(v,d.mode,S),g.return=d,d=g),a(d)):n(d,g)}return m}var Zs=J0(!0),Q0=J0(!1),fc=gr(null),pc=null,Ds=null,Of=null;function Ff(){Of=Ds=pc=null}function kf(t){var e=fc.current;ut(fc),t._currentValue=e}function sh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Hs(t,e){pc=t,Of=Ds=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(dn=!0),t.firstContext=null)}function Fn(t){var e=t._currentValue;if(Of!==t)if(t={context:t,memoizedValue:e,next:null},Ds===null){if(pc===null)throw Error(oe(308));Ds=t,pc.dependencies={lanes:0,firstContext:t}}else Ds=Ds.next=t;return e}var Ur=null;function Bf(t){Ur===null?Ur=[t]:Ur.push(t)}function ev(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Bf(e)):(n.next=r.next,r.next=n),e.interleaved=n,Ci(t,i)}function Ci(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Vi=!1;function jf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function tv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ti(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function nr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Ke&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ci(t,n)}return r=i.interleaved,r===null?(e.next=e,Bf(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ci(t,n)}function Ol(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bf(t,n)}}function bm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function mc(t,e,n,i){var r=t.updateQueue;Vi=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=u:o.next=u,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;a=0,h=u=l=null,o=s;do{var p=o.lane,x=o.eventTime;if((i&p)===p){h!==null&&(h=h.next={eventTime:x,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=t,y=o;switch(p=e,x=n,y.tag){case 1:if(_=y.payload,typeof _=="function"){f=_.call(x,f,p);break e}f=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=y.payload,p=typeof _=="function"?_.call(x,f,p):_,p==null)break e;f=xt({},f,p);break e;case 2:Vi=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,p=r.effects,p===null?r.effects=[o]:p.push(o))}else x={eventTime:x,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(u=h=x,l=f):h=h.next=x,a|=p;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;p=o,o=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);qr|=a,t.lanes=a,t.memoizedState=f}}function Tm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(oe(191,r));r.call(i)}}}var Ro={},ui=gr(Ro),ho=gr(Ro),fo=gr(Ro);function Or(t){if(t===Ro)throw Error(oe(174));return t}function zf(t,e){switch(ot(fo,e),ot(ho,t),ot(ui,Ro),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Bd(e,t)}ut(ui),ot(ui,e)}function Js(){ut(ui),ut(ho),ut(fo)}function nv(t){Or(fo.current);var e=Or(ui.current),n=Bd(e,t.type);e!==n&&(ot(ho,t),ot(ui,n))}function Hf(t){ho.current===t&&(ut(ui),ut(ho))}var pt=gr(0);function gc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Uu=[];function Vf(){for(var t=0;t<Uu.length;t++)Uu[t]._workInProgressVersionPrimary=null;Uu.length=0}var Fl=Li.ReactCurrentDispatcher,Ou=Li.ReactCurrentBatchConfig,Xr=0,mt=null,Ct=null,Ut=null,xc=!1,qa=!1,po=0,k1=0;function Gt(){throw Error(oe(321))}function Gf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ni(t[n],e[n]))return!1;return!0}function Wf(t,e,n,i,r,s){if(Xr=s,mt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Fl.current=t===null||t.memoizedState===null?H1:V1,t=n(i,r),qa){s=0;do{if(qa=!1,po=0,25<=s)throw Error(oe(301));s+=1,Ut=Ct=null,e.updateQueue=null,Fl.current=G1,t=n(i,r)}while(qa)}if(Fl.current=vc,e=Ct!==null&&Ct.next!==null,Xr=0,Ut=Ct=mt=null,xc=!1,e)throw Error(oe(300));return t}function Xf(){var t=po!==0;return po=0,t}function ai(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ut===null?mt.memoizedState=Ut=t:Ut=Ut.next=t,Ut}function kn(){if(Ct===null){var t=mt.alternate;t=t!==null?t.memoizedState:null}else t=Ct.next;var e=Ut===null?mt.memoizedState:Ut.next;if(e!==null)Ut=e,Ct=t;else{if(t===null)throw Error(oe(310));Ct=t,t={memoizedState:Ct.memoizedState,baseState:Ct.baseState,baseQueue:Ct.baseQueue,queue:Ct.queue,next:null},Ut===null?mt.memoizedState=Ut=t:Ut=Ut.next=t}return Ut}function mo(t,e){return typeof e=="function"?e(t):e}function Fu(t){var e=kn(),n=e.queue;if(n===null)throw Error(oe(311));n.lastRenderedReducer=t;var i=Ct,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var h=u.lane;if((Xr&h)===h)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var f={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=f,a=i):l=l.next=f,mt.lanes|=h,qr|=h}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,ni(i,e.memoizedState)||(dn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,mt.lanes|=s,qr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function ku(t){var e=kn(),n=e.queue;if(n===null)throw Error(oe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);ni(s,e.memoizedState)||(dn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function iv(){}function rv(t,e){var n=mt,i=kn(),r=e(),s=!ni(i.memoizedState,r);if(s&&(i.memoizedState=r,dn=!0),i=i.queue,qf(ov.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Ut!==null&&Ut.memoizedState.tag&1){if(n.flags|=2048,go(9,av.bind(null,n,i,r,e),void 0,null),Ft===null)throw Error(oe(349));Xr&30||sv(n,e,r)}return r}function sv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=mt.updateQueue,e===null?(e={lastEffect:null,stores:null},mt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function av(t,e,n,i){e.value=n,e.getSnapshot=i,lv(e)&&cv(t)}function ov(t,e,n){return n(function(){lv(e)&&cv(t)})}function lv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ni(t,n)}catch{return!0}}function cv(t){var e=Ci(t,1);e!==null&&ti(e,t,1,-1)}function Am(t){var e=ai();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:t},e.queue=t,t=t.dispatch=z1.bind(null,mt,t),[e.memoizedState,t]}function go(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=mt.updateQueue,e===null?(e={lastEffect:null,stores:null},mt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function uv(){return kn().memoizedState}function kl(t,e,n,i){var r=ai();mt.flags|=t,r.memoizedState=go(1|e,n,void 0,i===void 0?null:i)}function Wc(t,e,n,i){var r=kn();i=i===void 0?null:i;var s=void 0;if(Ct!==null){var a=Ct.memoizedState;if(s=a.destroy,i!==null&&Gf(i,a.deps)){r.memoizedState=go(e,n,s,i);return}}mt.flags|=t,r.memoizedState=go(1|e,n,s,i)}function Rm(t,e){return kl(8390656,8,t,e)}function qf(t,e){return Wc(2048,8,t,e)}function dv(t,e){return Wc(4,2,t,e)}function hv(t,e){return Wc(4,4,t,e)}function fv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function pv(t,e,n){return n=n!=null?n.concat([t]):null,Wc(4,4,fv.bind(null,e,t),n)}function $f(){}function mv(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Gf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function gv(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Gf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function xv(t,e,n){return Xr&21?(ni(n,e)||(n=E0(),mt.lanes|=n,qr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,dn=!0),t.memoizedState=n)}function B1(t,e){var n=rt;rt=n!==0&&4>n?n:4,t(!0);var i=Ou.transition;Ou.transition={};try{t(!1),e()}finally{rt=n,Ou.transition=i}}function vv(){return kn().memoizedState}function j1(t,e,n){var i=rr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},_v(t))yv(e,n);else if(n=ev(t,e,n,i),n!==null){var r=nn();ti(n,t,i,r),Sv(n,e,i)}}function z1(t,e,n){var i=rr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(_v(t))yv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,ni(o,a)){var l=e.interleaved;l===null?(r.next=r,Bf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=ev(t,e,r,i),n!==null&&(r=nn(),ti(n,t,i,r),Sv(n,e,i))}}function _v(t){var e=t.alternate;return t===mt||e!==null&&e===mt}function yv(t,e){qa=xc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Sv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bf(t,n)}}var vc={readContext:Fn,useCallback:Gt,useContext:Gt,useEffect:Gt,useImperativeHandle:Gt,useInsertionEffect:Gt,useLayoutEffect:Gt,useMemo:Gt,useReducer:Gt,useRef:Gt,useState:Gt,useDebugValue:Gt,useDeferredValue:Gt,useTransition:Gt,useMutableSource:Gt,useSyncExternalStore:Gt,useId:Gt,unstable_isNewReconciler:!1},H1={readContext:Fn,useCallback:function(t,e){return ai().memoizedState=[t,e===void 0?null:e],t},useContext:Fn,useEffect:Rm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,kl(4194308,4,fv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return kl(4194308,4,t,e)},useInsertionEffect:function(t,e){return kl(4,2,t,e)},useMemo:function(t,e){var n=ai();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ai();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=j1.bind(null,mt,t),[i.memoizedState,t]},useRef:function(t){var e=ai();return t={current:t},e.memoizedState=t},useState:Am,useDebugValue:$f,useDeferredValue:function(t){return ai().memoizedState=t},useTransition:function(){var t=Am(!1),e=t[0];return t=B1.bind(null,t[1]),ai().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=mt,r=ai();if(dt){if(n===void 0)throw Error(oe(407));n=n()}else{if(n=e(),Ft===null)throw Error(oe(349));Xr&30||sv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Rm(ov.bind(null,i,s,t),[t]),i.flags|=2048,go(9,av.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ai(),e=Ft.identifierPrefix;if(dt){var n=Mi,i=Ei;n=(i&~(1<<32-ei(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=po++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=k1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},V1={readContext:Fn,useCallback:mv,useContext:Fn,useEffect:qf,useImperativeHandle:pv,useInsertionEffect:dv,useLayoutEffect:hv,useMemo:gv,useReducer:Fu,useRef:uv,useState:function(){return Fu(mo)},useDebugValue:$f,useDeferredValue:function(t){var e=kn();return xv(e,Ct.memoizedState,t)},useTransition:function(){var t=Fu(mo)[0],e=kn().memoizedState;return[t,e]},useMutableSource:iv,useSyncExternalStore:rv,useId:vv,unstable_isNewReconciler:!1},G1={readContext:Fn,useCallback:mv,useContext:Fn,useEffect:qf,useImperativeHandle:pv,useInsertionEffect:dv,useLayoutEffect:hv,useMemo:gv,useReducer:ku,useRef:uv,useState:function(){return ku(mo)},useDebugValue:$f,useDeferredValue:function(t){var e=kn();return Ct===null?e.memoizedState=t:xv(e,Ct.memoizedState,t)},useTransition:function(){var t=ku(mo)[0],e=kn().memoizedState;return[t,e]},useMutableSource:iv,useSyncExternalStore:rv,useId:vv,unstable_isNewReconciler:!1};function Wn(t,e){if(t&&t.defaultProps){e=xt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function ah(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:xt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Xc={isMounted:function(t){return(t=t._reactInternals)?ns(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=nn(),r=rr(t),s=Ti(i,r);s.payload=e,n!=null&&(s.callback=n),e=nr(t,s,r),e!==null&&(ti(e,t,r,i),Ol(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=nn(),r=rr(t),s=Ti(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=nr(t,s,r),e!==null&&(ti(e,t,r,i),Ol(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=nn(),i=rr(t),r=Ti(n,i);r.tag=2,e!=null&&(r.callback=e),e=nr(t,r,i),e!==null&&(ti(e,t,i,n),Ol(e,t,i))}};function Cm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!oo(n,i)||!oo(r,s):!0}function Ev(t,e,n){var i=!1,r=dr,s=e.contextType;return typeof s=="object"&&s!==null?s=Fn(s):(r=fn(e)?Gr:Jt.current,i=e.contextTypes,s=(i=i!=null)?Ys(t,r):dr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Xc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Pm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Xc.enqueueReplaceState(e,e.state,null)}function oh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},jf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Fn(s):(s=fn(e)?Gr:Jt.current,r.context=Ys(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(ah(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Xc.enqueueReplaceState(r,r.state,null),mc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Qs(t,e){try{var n="",i=e;do n+=vS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Bu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function lh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var W1=typeof WeakMap=="function"?WeakMap:Map;function Mv(t,e,n){n=Ti(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){yc||(yc=!0,vh=i),lh(t,e)},n}function wv(t,e,n){n=Ti(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){lh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){lh(t,e),typeof i!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Nm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new W1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=sE.bind(null,t,e,n),e.then(t,t))}function Lm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Dm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ti(-1,1),e.tag=2,nr(n,e,1))),n.lanes|=1),t)}var X1=Li.ReactCurrentOwner,dn=!1;function en(t,e,n,i){e.child=t===null?Q0(e,null,n,i):Zs(e,t.child,n,i)}function Im(t,e,n,i,r){n=n.render;var s=e.ref;return Hs(e,r),i=Wf(t,e,n,i,s,r),n=Xf(),t!==null&&!dn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Pi(t,e,r)):(dt&&n&&Df(e),e.flags|=1,en(t,e,i,r),e.child)}function Um(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!np(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,bv(t,e,s,i,r)):(t=Hl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:oo,n(a,i)&&t.ref===e.ref)return Pi(t,e,r)}return e.flags|=1,t=sr(s,i),t.ref=e.ref,t.return=e,e.child=t}function bv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(oo(s,i)&&t.ref===e.ref)if(dn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(dn=!0);else return e.lanes=t.lanes,Pi(t,e,r)}return ch(t,e,n,i,r)}function Tv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ot(Us,Sn),Sn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ot(Us,Sn),Sn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ot(Us,Sn),Sn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ot(Us,Sn),Sn|=i;return en(t,e,r,n),e.child}function Av(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function ch(t,e,n,i,r){var s=fn(n)?Gr:Jt.current;return s=Ys(e,s),Hs(e,r),n=Wf(t,e,n,i,s,r),i=Xf(),t!==null&&!dn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Pi(t,e,r)):(dt&&i&&Df(e),e.flags|=1,en(t,e,n,r),e.child)}function Om(t,e,n,i,r){if(fn(n)){var s=!0;uc(e)}else s=!1;if(Hs(e,r),e.stateNode===null)Bl(t,e),Ev(e,n,i),oh(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=Fn(u):(u=fn(n)?Gr:Jt.current,u=Ys(e,u));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&Pm(e,a,i,u),Vi=!1;var p=e.memoizedState;a.state=p,mc(e,i,a,r),l=e.memoizedState,o!==i||p!==l||hn.current||Vi?(typeof h=="function"&&(ah(e,n,h,i),l=e.memoizedState),(o=Vi||Cm(e,n,o,i,p,l,u))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,tv(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:Wn(e.type,o),a.props=u,f=e.pendingProps,p=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Fn(l):(l=fn(n)?Gr:Jt.current,l=Ys(e,l));var x=n.getDerivedStateFromProps;(h=typeof x=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==f||p!==l)&&Pm(e,a,i,l),Vi=!1,p=e.memoizedState,a.state=p,mc(e,i,a,r);var _=e.memoizedState;o!==f||p!==_||hn.current||Vi?(typeof x=="function"&&(ah(e,n,x,i),_=e.memoizedState),(u=Vi||Cm(e,n,u,i,p,_,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),i=!1)}return uh(t,e,n,i,s,r)}function uh(t,e,n,i,r,s){Av(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Sm(e,n,!1),Pi(t,e,s);i=e.stateNode,X1.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Zs(e,t.child,null,s),e.child=Zs(e,null,o,s)):en(t,e,o,s),e.memoizedState=i.state,r&&Sm(e,n,!0),e.child}function Rv(t){var e=t.stateNode;e.pendingContext?ym(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ym(t,e.context,!1),zf(t,e.containerInfo)}function Fm(t,e,n,i,r){return Ks(),Uf(r),e.flags|=256,en(t,e,n,i),e.child}var dh={dehydrated:null,treeContext:null,retryLane:0};function hh(t){return{baseLanes:t,cachePool:null,transitions:null}}function Cv(t,e,n){var i=e.pendingProps,r=pt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ot(pt,r&1),t===null)return rh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Yc(a,i,0,null),t=zr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=hh(n),e.memoizedState=dh,t):Yf(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return q1(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=sr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=sr(o,s):(s=zr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?hh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=dh,i}return s=t.child,t=s.sibling,i=sr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Yf(t,e){return e=Yc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Jo(t,e,n,i){return i!==null&&Uf(i),Zs(e,t.child,null,n),t=Yf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function q1(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Bu(Error(oe(422))),Jo(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Yc({mode:"visible",children:i.children},r,0,null),s=zr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Zs(e,t.child,null,a),e.child.memoizedState=hh(a),e.memoizedState=dh,s);if(!(e.mode&1))return Jo(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(oe(419)),i=Bu(s,i,void 0),Jo(t,e,a,i)}if(o=(a&t.childLanes)!==0,dn||o){if(i=Ft,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ci(t,r),ti(i,t,r,-1))}return tp(),i=Bu(Error(oe(421))),Jo(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=aE.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,En=tr(r.nextSibling),Mn=e,dt=!0,$n=null,t!==null&&(Nn[Ln++]=Ei,Nn[Ln++]=Mi,Nn[Ln++]=Wr,Ei=t.id,Mi=t.overflow,Wr=e),e=Yf(e,i.children),e.flags|=4096,e)}function km(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),sh(t.return,e,n)}function ju(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Pv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(en(t,e,i.children,n),i=pt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&km(t,n,e);else if(t.tag===19)km(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ot(pt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&gc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ju(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&gc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ju(e,!0,n,null,s);break;case"together":ju(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Bl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Pi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),qr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(oe(153));if(e.child!==null){for(t=e.child,n=sr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=sr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function $1(t,e,n){switch(e.tag){case 3:Rv(e),Ks();break;case 5:nv(e);break;case 1:fn(e.type)&&uc(e);break;case 4:zf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ot(fc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ot(pt,pt.current&1),e.flags|=128,null):n&e.child.childLanes?Cv(t,e,n):(ot(pt,pt.current&1),t=Pi(t,e,n),t!==null?t.sibling:null);ot(pt,pt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Pv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ot(pt,pt.current),i)break;return null;case 22:case 23:return e.lanes=0,Tv(t,e,n)}return Pi(t,e,n)}var Nv,fh,Lv,Dv;Nv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};fh=function(){};Lv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Or(ui.current);var s=null;switch(n){case"input":r=Ud(t,r),i=Ud(t,i),s=[];break;case"select":r=xt({},r,{value:void 0}),i=xt({},i,{value:void 0}),s=[];break;case"textarea":r=kd(t,r),i=kd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=lc)}jd(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(eo.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(eo.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&lt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Dv=function(t,e,n,i){n!==i&&(e.flags|=4)};function wa(t,e){if(!dt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Wt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Y1(t,e,n){var i=e.pendingProps;switch(If(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Wt(e),null;case 1:return fn(e.type)&&cc(),Wt(e),null;case 3:return i=e.stateNode,Js(),ut(hn),ut(Jt),Vf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ko(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,$n!==null&&(Sh($n),$n=null))),fh(t,e),Wt(e),null;case 5:Hf(e);var r=Or(fo.current);if(n=e.type,t!==null&&e.stateNode!=null)Lv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(oe(166));return Wt(e),null}if(t=Or(ui.current),Ko(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[li]=e,i[uo]=s,t=(e.mode&1)!==0,n){case"dialog":lt("cancel",i),lt("close",i);break;case"iframe":case"object":case"embed":lt("load",i);break;case"video":case"audio":for(r=0;r<Ba.length;r++)lt(Ba[r],i);break;case"source":lt("error",i);break;case"img":case"image":case"link":lt("error",i),lt("load",i);break;case"details":lt("toggle",i);break;case"input":qp(i,s),lt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},lt("invalid",i);break;case"textarea":Yp(i,s),lt("invalid",i)}jd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Yo(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Yo(i.textContent,o,t),r=["children",""+o]):eo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&lt("scroll",i)}switch(n){case"input":zo(i),$p(i,s,!0);break;case"textarea":zo(i),Kp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=lc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=o0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[li]=e,t[uo]=i,Nv(t,e,!1,!1),e.stateNode=t;e:{switch(a=zd(n,i),n){case"dialog":lt("cancel",t),lt("close",t),r=i;break;case"iframe":case"object":case"embed":lt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ba.length;r++)lt(Ba[r],t);r=i;break;case"source":lt("error",t),r=i;break;case"img":case"image":case"link":lt("error",t),lt("load",t),r=i;break;case"details":lt("toggle",t),r=i;break;case"input":qp(t,i),r=Ud(t,i),lt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=xt({},i,{value:void 0}),lt("invalid",t);break;case"textarea":Yp(t,i),r=kd(t,i),lt("invalid",t);break;default:r=i}jd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?u0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&l0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&to(t,l):typeof l=="number"&&to(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(eo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&lt("scroll",t):l!=null&&_f(t,s,l,a))}switch(n){case"input":zo(t),$p(t,i,!1);break;case"textarea":zo(t),Kp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+ur(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ks(t,!!i.multiple,s,!1):i.defaultValue!=null&&ks(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=lc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Wt(e),null;case 6:if(t&&e.stateNode!=null)Dv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(oe(166));if(n=Or(fo.current),Or(ui.current),Ko(e)){if(i=e.stateNode,n=e.memoizedProps,i[li]=e,(s=i.nodeValue!==n)&&(t=Mn,t!==null))switch(t.tag){case 3:Yo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Yo(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[li]=e,e.stateNode=i}return Wt(e),null;case 13:if(ut(pt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(dt&&En!==null&&e.mode&1&&!(e.flags&128))Z0(),Ks(),e.flags|=98560,s=!1;else if(s=Ko(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(oe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(oe(317));s[li]=e}else Ks(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Wt(e),s=!1}else $n!==null&&(Sh($n),$n=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||pt.current&1?Nt===0&&(Nt=3):tp())),e.updateQueue!==null&&(e.flags|=4),Wt(e),null);case 4:return Js(),fh(t,e),t===null&&lo(e.stateNode.containerInfo),Wt(e),null;case 10:return kf(e.type._context),Wt(e),null;case 17:return fn(e.type)&&cc(),Wt(e),null;case 19:if(ut(pt),s=e.memoizedState,s===null)return Wt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)wa(s,!1);else{if(Nt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=gc(t),a!==null){for(e.flags|=128,wa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ot(pt,pt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Et()>ea&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304)}else{if(!i)if(t=gc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!dt)return Wt(e),null}else 2*Et()-s.renderingStartTime>ea&&n!==1073741824&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Et(),e.sibling=null,n=pt.current,ot(pt,i?n&1|2:n&1),e):(Wt(e),null);case 22:case 23:return ep(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Sn&1073741824&&(Wt(e),e.subtreeFlags&6&&(e.flags|=8192)):Wt(e),null;case 24:return null;case 25:return null}throw Error(oe(156,e.tag))}function K1(t,e){switch(If(e),e.tag){case 1:return fn(e.type)&&cc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Js(),ut(hn),ut(Jt),Vf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Hf(e),null;case 13:if(ut(pt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(oe(340));Ks()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ut(pt),null;case 4:return Js(),null;case 10:return kf(e.type._context),null;case 22:case 23:return ep(),null;case 24:return null;default:return null}}var Qo=!1,Yt=!1,Z1=typeof WeakSet=="function"?WeakSet:Set,ye=null;function Is(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){yt(t,e,i)}else n.current=null}function ph(t,e,n){try{n()}catch(i){yt(t,e,i)}}var Bm=!1;function J1(t,e){if(Zd=sc,t=k0(),Lf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,h=0,f=t,p=null;t:for(;;){for(var x;f!==n||r!==0&&f.nodeType!==3||(o=a+r),f!==s||i!==0&&f.nodeType!==3||(l=a+i),f.nodeType===3&&(a+=f.nodeValue.length),(x=f.firstChild)!==null;)p=f,f=x;for(;;){if(f===t)break t;if(p===n&&++u===r&&(o=a),p===s&&++h===i&&(l=a),(x=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=x}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Jd={focusedElem:t,selectionRange:n},sc=!1,ye=e;ye!==null;)if(e=ye,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ye=t;else for(;ye!==null;){e=ye;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var y=_.memoizedProps,m=_.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Wn(e.type,y),m);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(oe(163))}}catch(S){yt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,ye=t;break}ye=e.return}return _=Bm,Bm=!1,_}function $a(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&ph(e,n,s)}r=r.next}while(r!==i)}}function qc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function mh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Iv(t){var e=t.alternate;e!==null&&(t.alternate=null,Iv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[li],delete e[uo],delete e[th],delete e[I1],delete e[U1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Uv(t){return t.tag===5||t.tag===3||t.tag===4}function jm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Uv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=lc));else if(i!==4&&(t=t.child,t!==null))for(gh(t,e,n),t=t.sibling;t!==null;)gh(t,e,n),t=t.sibling}function xh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(xh(t,e,n),t=t.sibling;t!==null;)xh(t,e,n),t=t.sibling}var jt=null,Xn=!1;function Ui(t,e,n){for(n=n.child;n!==null;)Ov(t,e,n),n=n.sibling}function Ov(t,e,n){if(ci&&typeof ci.onCommitFiberUnmount=="function")try{ci.onCommitFiberUnmount(Bc,n)}catch{}switch(n.tag){case 5:Yt||Is(n,e);case 6:var i=jt,r=Xn;jt=null,Ui(t,e,n),jt=i,Xn=r,jt!==null&&(Xn?(t=jt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):jt.removeChild(n.stateNode));break;case 18:jt!==null&&(Xn?(t=jt,n=n.stateNode,t.nodeType===8?Du(t.parentNode,n):t.nodeType===1&&Du(t,n),so(t)):Du(jt,n.stateNode));break;case 4:i=jt,r=Xn,jt=n.stateNode.containerInfo,Xn=!0,Ui(t,e,n),jt=i,Xn=r;break;case 0:case 11:case 14:case 15:if(!Yt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&ph(n,e,a),r=r.next}while(r!==i)}Ui(t,e,n);break;case 1:if(!Yt&&(Is(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){yt(n,e,o)}Ui(t,e,n);break;case 21:Ui(t,e,n);break;case 22:n.mode&1?(Yt=(i=Yt)||n.memoizedState!==null,Ui(t,e,n),Yt=i):Ui(t,e,n);break;default:Ui(t,e,n)}}function zm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Z1),e.forEach(function(i){var r=oE.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function zn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:jt=o.stateNode,Xn=!1;break e;case 3:jt=o.stateNode.containerInfo,Xn=!0;break e;case 4:jt=o.stateNode.containerInfo,Xn=!0;break e}o=o.return}if(jt===null)throw Error(oe(160));Ov(s,a,r),jt=null,Xn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){yt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Fv(e,t),e=e.sibling}function Fv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(zn(e,t),ri(t),i&4){try{$a(3,t,t.return),qc(3,t)}catch(y){yt(t,t.return,y)}try{$a(5,t,t.return)}catch(y){yt(t,t.return,y)}}break;case 1:zn(e,t),ri(t),i&512&&n!==null&&Is(n,n.return);break;case 5:if(zn(e,t),ri(t),i&512&&n!==null&&Is(n,n.return),t.flags&32){var r=t.stateNode;try{to(r,"")}catch(y){yt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&s0(r,s),zd(o,a);var u=zd(o,s);for(a=0;a<l.length;a+=2){var h=l[a],f=l[a+1];h==="style"?u0(r,f):h==="dangerouslySetInnerHTML"?l0(r,f):h==="children"?to(r,f):_f(r,h,f,u)}switch(o){case"input":Od(r,s);break;case"textarea":a0(r,s);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var x=s.value;x!=null?ks(r,!!s.multiple,x,!1):p!==!!s.multiple&&(s.defaultValue!=null?ks(r,!!s.multiple,s.defaultValue,!0):ks(r,!!s.multiple,s.multiple?[]:"",!1))}r[uo]=s}catch(y){yt(t,t.return,y)}}break;case 6:if(zn(e,t),ri(t),i&4){if(t.stateNode===null)throw Error(oe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){yt(t,t.return,y)}}break;case 3:if(zn(e,t),ri(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{so(e.containerInfo)}catch(y){yt(t,t.return,y)}break;case 4:zn(e,t),ri(t);break;case 13:zn(e,t),ri(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Jf=Et())),i&4&&zm(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Yt=(u=Yt)||h,zn(e,t),Yt=u):zn(e,t),ri(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(ye=t,h=t.child;h!==null;){for(f=ye=h;ye!==null;){switch(p=ye,x=p.child,p.tag){case 0:case 11:case 14:case 15:$a(4,p,p.return);break;case 1:Is(p,p.return);var _=p.stateNode;if(typeof _.componentWillUnmount=="function"){i=p,n=p.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(y){yt(i,n,y)}}break;case 5:Is(p,p.return);break;case 22:if(p.memoizedState!==null){Vm(f);continue}}x!==null?(x.return=p,ye=x):Vm(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=c0("display",a))}catch(y){yt(t,t.return,y)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(y){yt(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:zn(e,t),ri(t),i&4&&zm(t);break;case 21:break;default:zn(e,t),ri(t)}}function ri(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Uv(n)){var i=n;break e}n=n.return}throw Error(oe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(to(r,""),i.flags&=-33);var s=jm(t);xh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=jm(t);gh(t,o,a);break;default:throw Error(oe(161))}}catch(l){yt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Q1(t,e,n){ye=t,kv(t)}function kv(t,e,n){for(var i=(t.mode&1)!==0;ye!==null;){var r=ye,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Qo;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Yt;o=Qo;var u=Yt;if(Qo=a,(Yt=l)&&!u)for(ye=r;ye!==null;)a=ye,l=a.child,a.tag===22&&a.memoizedState!==null?Gm(r):l!==null?(l.return=a,ye=l):Gm(r);for(;s!==null;)ye=s,kv(s),s=s.sibling;ye=r,Qo=o,Yt=u}Hm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ye=s):Hm(t)}}function Hm(t){for(;ye!==null;){var e=ye;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Yt||qc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Yt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Wn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Tm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Tm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&so(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(oe(163))}Yt||e.flags&512&&mh(e)}catch(p){yt(e,e.return,p)}}if(e===t){ye=null;break}if(n=e.sibling,n!==null){n.return=e.return,ye=n;break}ye=e.return}}function Vm(t){for(;ye!==null;){var e=ye;if(e===t){ye=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ye=n;break}ye=e.return}}function Gm(t){for(;ye!==null;){var e=ye;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{qc(4,e)}catch(l){yt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){yt(e,r,l)}}var s=e.return;try{mh(e)}catch(l){yt(e,s,l)}break;case 5:var a=e.return;try{mh(e)}catch(l){yt(e,a,l)}}}catch(l){yt(e,e.return,l)}if(e===t){ye=null;break}var o=e.sibling;if(o!==null){o.return=e.return,ye=o;break}ye=e.return}}var eE=Math.ceil,_c=Li.ReactCurrentDispatcher,Kf=Li.ReactCurrentOwner,On=Li.ReactCurrentBatchConfig,Ke=0,Ft=null,At=null,zt=0,Sn=0,Us=gr(0),Nt=0,xo=null,qr=0,$c=0,Zf=0,Ya=null,cn=null,Jf=0,ea=1/0,yi=null,yc=!1,vh=null,ir=null,el=!1,Ki=null,Sc=0,Ka=0,_h=null,jl=-1,zl=0;function nn(){return Ke&6?Et():jl!==-1?jl:jl=Et()}function rr(t){return t.mode&1?Ke&2&&zt!==0?zt&-zt:F1.transition!==null?(zl===0&&(zl=E0()),zl):(t=rt,t!==0||(t=window.event,t=t===void 0?16:C0(t.type)),t):1}function ti(t,e,n,i){if(50<Ka)throw Ka=0,_h=null,Error(oe(185));bo(t,n,i),(!(Ke&2)||t!==Ft)&&(t===Ft&&(!(Ke&2)&&($c|=n),Nt===4&&Xi(t,zt)),pn(t,i),n===1&&Ke===0&&!(e.mode&1)&&(ea=Et()+500,Gc&&xr()))}function pn(t,e){var n=t.callbackNode;FS(t,e);var i=rc(t,t===Ft?zt:0);if(i===0)n!==null&&Qp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Qp(n),e===1)t.tag===0?O1(Wm.bind(null,t)):$0(Wm.bind(null,t)),L1(function(){!(Ke&6)&&xr()}),n=null;else{switch(M0(i)){case 1:n=wf;break;case 4:n=y0;break;case 16:n=ic;break;case 536870912:n=S0;break;default:n=ic}n=Xv(n,Bv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Bv(t,e){if(jl=-1,zl=0,Ke&6)throw Error(oe(327));var n=t.callbackNode;if(Vs()&&t.callbackNode!==n)return null;var i=rc(t,t===Ft?zt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Ec(t,i);else{e=i;var r=Ke;Ke|=2;var s=zv();(Ft!==t||zt!==e)&&(yi=null,ea=Et()+500,jr(t,e));do try{iE();break}catch(o){jv(t,o)}while(!0);Ff(),_c.current=s,Ke=r,At!==null?e=0:(Ft=null,zt=0,e=Nt)}if(e!==0){if(e===2&&(r=Xd(t),r!==0&&(i=r,e=yh(t,r))),e===1)throw n=xo,jr(t,0),Xi(t,i),pn(t,Et()),n;if(e===6)Xi(t,i);else{if(r=t.current.alternate,!(i&30)&&!tE(r)&&(e=Ec(t,i),e===2&&(s=Xd(t),s!==0&&(i=s,e=yh(t,s))),e===1))throw n=xo,jr(t,0),Xi(t,i),pn(t,Et()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(oe(345));case 2:Pr(t,cn,yi);break;case 3:if(Xi(t,i),(i&130023424)===i&&(e=Jf+500-Et(),10<e)){if(rc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){nn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=eh(Pr.bind(null,t,cn,yi),e);break}Pr(t,cn,yi);break;case 4:if(Xi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-ei(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Et()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*eE(i/1960))-i,10<i){t.timeoutHandle=eh(Pr.bind(null,t,cn,yi),i);break}Pr(t,cn,yi);break;case 5:Pr(t,cn,yi);break;default:throw Error(oe(329))}}}return pn(t,Et()),t.callbackNode===n?Bv.bind(null,t):null}function yh(t,e){var n=Ya;return t.current.memoizedState.isDehydrated&&(jr(t,e).flags|=256),t=Ec(t,e),t!==2&&(e=cn,cn=n,e!==null&&Sh(e)),t}function Sh(t){cn===null?cn=t:cn.push.apply(cn,t)}function tE(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ni(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xi(t,e){for(e&=~Zf,e&=~$c,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ei(e),i=1<<n;t[n]=-1,e&=~i}}function Wm(t){if(Ke&6)throw Error(oe(327));Vs();var e=rc(t,0);if(!(e&1))return pn(t,Et()),null;var n=Ec(t,e);if(t.tag!==0&&n===2){var i=Xd(t);i!==0&&(e=i,n=yh(t,i))}if(n===1)throw n=xo,jr(t,0),Xi(t,e),pn(t,Et()),n;if(n===6)throw Error(oe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Pr(t,cn,yi),pn(t,Et()),null}function Qf(t,e){var n=Ke;Ke|=1;try{return t(e)}finally{Ke=n,Ke===0&&(ea=Et()+500,Gc&&xr())}}function $r(t){Ki!==null&&Ki.tag===0&&!(Ke&6)&&Vs();var e=Ke;Ke|=1;var n=On.transition,i=rt;try{if(On.transition=null,rt=1,t)return t()}finally{rt=i,On.transition=n,Ke=e,!(Ke&6)&&xr()}}function ep(){Sn=Us.current,ut(Us)}function jr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,N1(n)),At!==null)for(n=At.return;n!==null;){var i=n;switch(If(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&cc();break;case 3:Js(),ut(hn),ut(Jt),Vf();break;case 5:Hf(i);break;case 4:Js();break;case 13:ut(pt);break;case 19:ut(pt);break;case 10:kf(i.type._context);break;case 22:case 23:ep()}n=n.return}if(Ft=t,At=t=sr(t.current,null),zt=Sn=e,Nt=0,xo=null,Zf=$c=qr=0,cn=Ya=null,Ur!==null){for(e=0;e<Ur.length;e++)if(n=Ur[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Ur=null}return t}function jv(t,e){do{var n=At;try{if(Ff(),Fl.current=vc,xc){for(var i=mt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}xc=!1}if(Xr=0,Ut=Ct=mt=null,qa=!1,po=0,Kf.current=null,n===null||n.return===null){Nt=1,xo=e,At=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=zt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,h=o,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var p=h.alternate;p?(h.updateQueue=p.updateQueue,h.memoizedState=p.memoizedState,h.lanes=p.lanes):(h.updateQueue=null,h.memoizedState=null)}var x=Lm(a);if(x!==null){x.flags&=-257,Dm(x,a,o,s,e),x.mode&1&&Nm(s,u,e),e=x,l=u;var _=e.updateQueue;if(_===null){var y=new Set;y.add(l),e.updateQueue=y}else _.add(l);break e}else{if(!(e&1)){Nm(s,u,e),tp();break e}l=Error(oe(426))}}else if(dt&&o.mode&1){var m=Lm(a);if(m!==null){!(m.flags&65536)&&(m.flags|=256),Dm(m,a,o,s,e),Uf(Qs(l,o));break e}}s=l=Qs(l,o),Nt!==4&&(Nt=2),Ya===null?Ya=[s]:Ya.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Mv(s,l,e);bm(s,d);break e;case 1:o=l;var g=s.type,v=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(ir===null||!ir.has(v)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=wv(s,o,e);bm(s,S);break e}}s=s.return}while(s!==null)}Vv(n)}catch(R){e=R,At===n&&n!==null&&(At=n=n.return);continue}break}while(!0)}function zv(){var t=_c.current;return _c.current=vc,t===null?vc:t}function tp(){(Nt===0||Nt===3||Nt===2)&&(Nt=4),Ft===null||!(qr&268435455)&&!($c&268435455)||Xi(Ft,zt)}function Ec(t,e){var n=Ke;Ke|=2;var i=zv();(Ft!==t||zt!==e)&&(yi=null,jr(t,e));do try{nE();break}catch(r){jv(t,r)}while(!0);if(Ff(),Ke=n,_c.current=i,At!==null)throw Error(oe(261));return Ft=null,zt=0,Nt}function nE(){for(;At!==null;)Hv(At)}function iE(){for(;At!==null&&!RS();)Hv(At)}function Hv(t){var e=Wv(t.alternate,t,Sn);t.memoizedProps=t.pendingProps,e===null?Vv(t):At=e,Kf.current=null}function Vv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=K1(n,e),n!==null){n.flags&=32767,At=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Nt=6,At=null;return}}else if(n=Y1(n,e,Sn),n!==null){At=n;return}if(e=e.sibling,e!==null){At=e;return}At=e=t}while(e!==null);Nt===0&&(Nt=5)}function Pr(t,e,n){var i=rt,r=On.transition;try{On.transition=null,rt=1,rE(t,e,n,i)}finally{On.transition=r,rt=i}return null}function rE(t,e,n,i){do Vs();while(Ki!==null);if(Ke&6)throw Error(oe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(oe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(kS(t,s),t===Ft&&(At=Ft=null,zt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||el||(el=!0,Xv(ic,function(){return Vs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=On.transition,On.transition=null;var a=rt;rt=1;var o=Ke;Ke|=4,Kf.current=null,J1(t,n),Fv(n,t),w1(Jd),sc=!!Zd,Jd=Zd=null,t.current=n,Q1(n),CS(),Ke=o,rt=a,On.transition=s}else t.current=n;if(el&&(el=!1,Ki=t,Sc=r),s=t.pendingLanes,s===0&&(ir=null),LS(n.stateNode),pn(t,Et()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(yc)throw yc=!1,t=vh,vh=null,t;return Sc&1&&t.tag!==0&&Vs(),s=t.pendingLanes,s&1?t===_h?Ka++:(Ka=0,_h=t):Ka=0,xr(),null}function Vs(){if(Ki!==null){var t=M0(Sc),e=On.transition,n=rt;try{if(On.transition=null,rt=16>t?16:t,Ki===null)var i=!1;else{if(t=Ki,Ki=null,Sc=0,Ke&6)throw Error(oe(331));var r=Ke;for(Ke|=4,ye=t.current;ye!==null;){var s=ye,a=s.child;if(ye.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(ye=u;ye!==null;){var h=ye;switch(h.tag){case 0:case 11:case 15:$a(8,h,s)}var f=h.child;if(f!==null)f.return=h,ye=f;else for(;ye!==null;){h=ye;var p=h.sibling,x=h.return;if(Iv(h),h===u){ye=null;break}if(p!==null){p.return=x,ye=p;break}ye=x}}}var _=s.alternate;if(_!==null){var y=_.child;if(y!==null){_.child=null;do{var m=y.sibling;y.sibling=null,y=m}while(y!==null)}}ye=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,ye=a;else e:for(;ye!==null;){if(s=ye,s.flags&2048)switch(s.tag){case 0:case 11:case 15:$a(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ye=d;break e}ye=s.return}}var g=t.current;for(ye=g;ye!==null;){a=ye;var v=a.child;if(a.subtreeFlags&2064&&v!==null)v.return=a,ye=v;else e:for(a=g;ye!==null;){if(o=ye,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:qc(9,o)}}catch(R){yt(o,o.return,R)}if(o===a){ye=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,ye=S;break e}ye=o.return}}if(Ke=r,xr(),ci&&typeof ci.onPostCommitFiberRoot=="function")try{ci.onPostCommitFiberRoot(Bc,t)}catch{}i=!0}return i}finally{rt=n,On.transition=e}}return!1}function Xm(t,e,n){e=Qs(n,e),e=Mv(t,e,1),t=nr(t,e,1),e=nn(),t!==null&&(bo(t,1,e),pn(t,e))}function yt(t,e,n){if(t.tag===3)Xm(t,t,n);else for(;e!==null;){if(e.tag===3){Xm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ir===null||!ir.has(i))){t=Qs(n,t),t=wv(e,t,1),e=nr(e,t,1),t=nn(),e!==null&&(bo(e,1,t),pn(e,t));break}}e=e.return}}function sE(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=nn(),t.pingedLanes|=t.suspendedLanes&n,Ft===t&&(zt&n)===n&&(Nt===4||Nt===3&&(zt&130023424)===zt&&500>Et()-Jf?jr(t,0):Zf|=n),pn(t,e)}function Gv(t,e){e===0&&(t.mode&1?(e=Go,Go<<=1,!(Go&130023424)&&(Go=4194304)):e=1);var n=nn();t=Ci(t,e),t!==null&&(bo(t,e,n),pn(t,n))}function aE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Gv(t,n)}function oE(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(oe(314))}i!==null&&i.delete(e),Gv(t,n)}var Wv;Wv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||hn.current)dn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return dn=!1,$1(t,e,n);dn=!!(t.flags&131072)}else dn=!1,dt&&e.flags&1048576&&Y0(e,hc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Bl(t,e),t=e.pendingProps;var r=Ys(e,Jt.current);Hs(e,n),r=Wf(null,e,i,t,r,n);var s=Xf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,fn(i)?(s=!0,uc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,jf(e),r.updater=Xc,e.stateNode=r,r._reactInternals=e,oh(e,i,t,n),e=uh(null,e,i,!0,s,n)):(e.tag=0,dt&&s&&Df(e),en(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Bl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=cE(i),t=Wn(i,t),r){case 0:e=ch(null,e,i,t,n);break e;case 1:e=Om(null,e,i,t,n);break e;case 11:e=Im(null,e,i,t,n);break e;case 14:e=Um(null,e,i,Wn(i.type,t),n);break e}throw Error(oe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),ch(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),Om(t,e,i,r,n);case 3:e:{if(Rv(e),t===null)throw Error(oe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,tv(t,e),mc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Qs(Error(oe(423)),e),e=Fm(t,e,i,n,r);break e}else if(i!==r){r=Qs(Error(oe(424)),e),e=Fm(t,e,i,n,r);break e}else for(En=tr(e.stateNode.containerInfo.firstChild),Mn=e,dt=!0,$n=null,n=Q0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ks(),i===r){e=Pi(t,e,n);break e}en(t,e,i,n)}e=e.child}return e;case 5:return nv(e),t===null&&rh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Qd(i,r)?a=null:s!==null&&Qd(i,s)&&(e.flags|=32),Av(t,e),en(t,e,a,n),e.child;case 6:return t===null&&rh(e),null;case 13:return Cv(t,e,n);case 4:return zf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Zs(e,null,i,n):en(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),Im(t,e,i,r,n);case 7:return en(t,e,e.pendingProps,n),e.child;case 8:return en(t,e,e.pendingProps.children,n),e.child;case 12:return en(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,ot(fc,i._currentValue),i._currentValue=a,s!==null)if(ni(s.value,a)){if(s.children===r.children&&!hn.current){e=Pi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ti(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?l.next=l:(l.next=h.next,h.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),sh(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(oe(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),sh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}en(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Hs(e,n),r=Fn(r),i=i(r),e.flags|=1,en(t,e,i,n),e.child;case 14:return i=e.type,r=Wn(i,e.pendingProps),r=Wn(i.type,r),Um(t,e,i,r,n);case 15:return bv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wn(i,r),Bl(t,e),e.tag=1,fn(i)?(t=!0,uc(e)):t=!1,Hs(e,n),Ev(e,i,r),oh(e,i,r,n),uh(null,e,i,!0,t,n);case 19:return Pv(t,e,n);case 22:return Tv(t,e,n)}throw Error(oe(156,e.tag))};function Xv(t,e){return _0(t,e)}function lE(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function In(t,e,n,i){return new lE(t,e,n,i)}function np(t){return t=t.prototype,!(!t||!t.isReactComponent)}function cE(t){if(typeof t=="function")return np(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sf)return 11;if(t===Ef)return 14}return 2}function sr(t,e){var n=t.alternate;return n===null?(n=In(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Hl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")np(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case bs:return zr(n.children,r,s,e);case yf:a=8,r|=8;break;case Nd:return t=In(12,n,e,r|2),t.elementType=Nd,t.lanes=s,t;case Ld:return t=In(13,n,e,r),t.elementType=Ld,t.lanes=s,t;case Dd:return t=In(19,n,e,r),t.elementType=Dd,t.lanes=s,t;case n0:return Yc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case e0:a=10;break e;case t0:a=9;break e;case Sf:a=11;break e;case Ef:a=14;break e;case Hi:a=16,i=null;break e}throw Error(oe(130,t==null?t:typeof t,""))}return e=In(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function zr(t,e,n,i){return t=In(7,t,i,e),t.lanes=n,t}function Yc(t,e,n,i){return t=In(22,t,i,e),t.elementType=n0,t.lanes=n,t.stateNode={isHidden:!1},t}function zu(t,e,n){return t=In(6,t,null,e),t.lanes=n,t}function Hu(t,e,n){return e=In(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function uE(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Eu(0),this.expirationTimes=Eu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function ip(t,e,n,i,r,s,a,o,l){return t=new uE(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=In(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},jf(s),t}function dE(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ws,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function qv(t){if(!t)return dr;t=t._reactInternals;e:{if(ns(t)!==t||t.tag!==1)throw Error(oe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(oe(171))}if(t.tag===1){var n=t.type;if(fn(n))return q0(t,n,e)}return e}function $v(t,e,n,i,r,s,a,o,l){return t=ip(n,i,!0,t,r,s,a,o,l),t.context=qv(null),n=t.current,i=nn(),r=rr(n),s=Ti(i,r),s.callback=e??null,nr(n,s,r),t.current.lanes=r,bo(t,r,i),pn(t,i),t}function Kc(t,e,n,i){var r=e.current,s=nn(),a=rr(r);return n=qv(n),e.context===null?e.context=n:e.pendingContext=n,e=Ti(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=nr(r,e,a),t!==null&&(ti(t,r,a,s),Ol(t,r,a)),a}function Mc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function qm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function rp(t,e){qm(t,e),(t=t.alternate)&&qm(t,e)}function hE(){return null}var Yv=typeof reportError=="function"?reportError:function(t){console.error(t)};function sp(t){this._internalRoot=t}Zc.prototype.render=sp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(oe(409));Kc(t,e,null,null)};Zc.prototype.unmount=sp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;$r(function(){Kc(null,t,null,null)}),e[Ri]=null}};function Zc(t){this._internalRoot=t}Zc.prototype.unstable_scheduleHydration=function(t){if(t){var e=T0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Wi.length&&e!==0&&e<Wi[n].priority;n++);Wi.splice(n,0,t),n===0&&R0(t)}};function ap(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Jc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function $m(){}function fE(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Mc(a);s.call(u)}}var a=$v(e,i,t,0,null,!1,!1,"",$m);return t._reactRootContainer=a,t[Ri]=a.current,lo(t.nodeType===8?t.parentNode:t),$r(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Mc(l);o.call(u)}}var l=ip(t,0,!1,null,null,!1,!1,"",$m);return t._reactRootContainer=l,t[Ri]=l.current,lo(t.nodeType===8?t.parentNode:t),$r(function(){Kc(e,l,n,i)}),l}function Qc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Mc(a);o.call(l)}}Kc(e,a,t,r)}else a=fE(n,e,t,r,i);return Mc(a)}w0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ka(e.pendingLanes);n!==0&&(bf(e,n|1),pn(e,Et()),!(Ke&6)&&(ea=Et()+500,xr()))}break;case 13:$r(function(){var i=Ci(t,1);if(i!==null){var r=nn();ti(i,t,1,r)}}),rp(t,1)}};Tf=function(t){if(t.tag===13){var e=Ci(t,134217728);if(e!==null){var n=nn();ti(e,t,134217728,n)}rp(t,134217728)}};b0=function(t){if(t.tag===13){var e=rr(t),n=Ci(t,e);if(n!==null){var i=nn();ti(n,t,e,i)}rp(t,e)}};T0=function(){return rt};A0=function(t,e){var n=rt;try{return rt=t,e()}finally{rt=n}};Vd=function(t,e,n){switch(e){case"input":if(Od(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Vc(i);if(!r)throw Error(oe(90));r0(i),Od(i,r)}}}break;case"textarea":a0(t,n);break;case"select":e=n.value,e!=null&&ks(t,!!n.multiple,e,!1)}};f0=Qf;p0=$r;var pE={usingClientEntryPoint:!1,Events:[Ao,Cs,Vc,d0,h0,Qf]},ba={findFiberByHostInstance:Ir,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},mE={bundleType:ba.bundleType,version:ba.version,rendererPackageName:ba.rendererPackageName,rendererConfig:ba.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Li.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=x0(t),t===null?null:t.stateNode},findFiberByHostInstance:ba.findFiberByHostInstance||hE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tl.isDisabled&&tl.supportsFiber)try{Bc=tl.inject(mE),ci=tl}catch{}}Tn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pE;Tn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ap(e))throw Error(oe(200));return dE(t,e,null,n)};Tn.createRoot=function(t,e){if(!ap(t))throw Error(oe(299));var n=!1,i="",r=Yv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ip(t,1,!1,null,null,n,!1,i,r),t[Ri]=e.current,lo(t.nodeType===8?t.parentNode:t),new sp(e)};Tn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(oe(188)):(t=Object.keys(t).join(","),Error(oe(268,t)));return t=x0(e),t=t===null?null:t.stateNode,t};Tn.flushSync=function(t){return $r(t)};Tn.hydrate=function(t,e,n){if(!Jc(e))throw Error(oe(200));return Qc(null,t,e,!0,n)};Tn.hydrateRoot=function(t,e,n){if(!ap(t))throw Error(oe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=Yv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=$v(e,null,t,1,n??null,r,!1,s,a),t[Ri]=e.current,lo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Zc(e)};Tn.render=function(t,e,n){if(!Jc(e))throw Error(oe(200));return Qc(null,t,e,!1,n)};Tn.unmountComponentAtNode=function(t){if(!Jc(t))throw Error(oe(40));return t._reactRootContainer?($r(function(){Qc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1};Tn.unstable_batchedUpdates=Qf;Tn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Jc(n))throw Error(oe(200));if(t==null||t._reactInternals===void 0)throw Error(oe(38));return Qc(t,e,n,!1,i)};Tn.version="18.3.1-next-f1338f8080-20240426";function Kv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kv)}catch(t){console.error(t)}}Kv(),Kx.exports=Tn;var gE=Kx.exports,Ym=gE;Cd.createRoot=Ym.createRoot,Cd.hydrateRoot=Ym.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function vo(){return vo=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)({}).hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},vo.apply(null,arguments)}var Zi;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Zi||(Zi={}));const Km="popstate";function xE(t){t===void 0&&(t={});function e(i,r){let{pathname:s,search:a,hash:o}=i.location;return Eh("",{pathname:s,search:a,hash:o},r.state&&r.state.usr||null,r.state&&r.state.key||"default")}function n(i,r){return typeof r=="string"?r:wc(r)}return _E(e,n,null,t)}function gt(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Zv(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function vE(){return Math.random().toString(36).substr(2,8)}function Zm(t,e){return{usr:t.state,key:t.key,idx:e}}function Eh(t,e,n,i){return n===void 0&&(n=null),vo({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?ua(e):e,{state:n,key:e&&e.key||i||vE()})}function wc(t){let{pathname:e="/",search:n="",hash:i=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),i&&i!=="#"&&(e+=i.charAt(0)==="#"?i:"#"+i),e}function ua(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let i=t.indexOf("?");i>=0&&(e.search=t.substr(i),t=t.substr(0,i)),t&&(e.pathname=t)}return e}function _E(t,e,n,i){i===void 0&&(i={});let{window:r=document.defaultView,v5Compat:s=!1}=i,a=r.history,o=Zi.Pop,l=null,u=h();u==null&&(u=0,a.replaceState(vo({},a.state,{idx:u}),""));function h(){return(a.state||{idx:null}).idx}function f(){o=Zi.Pop;let m=h(),d=m==null?null:m-u;u=m,l&&l({action:o,location:y.location,delta:d})}function p(m,d){o=Zi.Push;let g=Eh(y.location,m,d);u=h()+1;let v=Zm(g,u),S=y.createHref(g);try{a.pushState(v,"",S)}catch(R){if(R instanceof DOMException&&R.name==="DataCloneError")throw R;r.location.assign(S)}s&&l&&l({action:o,location:y.location,delta:1})}function x(m,d){o=Zi.Replace;let g=Eh(y.location,m,d);u=h();let v=Zm(g,u),S=y.createHref(g);a.replaceState(v,"",S),s&&l&&l({action:o,location:y.location,delta:0})}function _(m){let d=r.location.origin!=="null"?r.location.origin:r.location.href,g=typeof m=="string"?m:wc(m);return g=g.replace(/ $/,"%20"),gt(d,"No window.location.(origin|href) available to create URL for href: "+g),new URL(g,d)}let y={get action(){return o},get location(){return t(r,a)},listen(m){if(l)throw new Error("A history only accepts one active listener");return r.addEventListener(Km,f),l=m,()=>{r.removeEventListener(Km,f),l=null}},createHref(m){return e(r,m)},createURL:_,encodeLocation(m){let d=_(m);return{pathname:d.pathname,search:d.search,hash:d.hash}},push:p,replace:x,go(m){return a.go(m)}};return y}var Jm;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Jm||(Jm={}));function yE(t,e,n){return n===void 0&&(n="/"),SE(t,e,n)}function SE(t,e,n,i){let r=typeof e=="string"?ua(e):e,s=ta(r.pathname||"/",n);if(s==null)return null;let a=Jv(t);EE(a);let o=null,l=DE(s);for(let u=0;o==null&&u<a.length;++u)o=NE(a[u],l);return o}function Jv(t,e,n,i){e===void 0&&(e=[]),n===void 0&&(n=[]),i===void 0&&(i="");let r=(s,a,o)=>{let l={relativePath:o===void 0?s.path||"":o,caseSensitive:s.caseSensitive===!0,childrenIndex:a,route:s};l.relativePath.startsWith("/")&&(gt(l.relativePath.startsWith(i),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(i.length));let u=ar([i,l.relativePath]),h=n.concat(l);s.children&&s.children.length>0&&(gt(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Jv(s.children,e,h,u)),!(s.path==null&&!s.index)&&e.push({path:u,score:CE(u,s.index),routesMeta:h})};return t.forEach((s,a)=>{var o;if(s.path===""||!((o=s.path)!=null&&o.includes("?")))r(s,a);else for(let l of Qv(s.path))r(s,a,l)}),e}function Qv(t){let e=t.split("/");if(e.length===0)return[];let[n,...i]=e,r=n.endsWith("?"),s=n.replace(/\?$/,"");if(i.length===0)return r?[s,""]:[s];let a=Qv(i.join("/")),o=[];return o.push(...a.map(l=>l===""?s:[s,l].join("/"))),r&&o.push(...a),o.map(l=>t.startsWith("/")&&l===""?"/":l)}function EE(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:PE(e.routesMeta.map(i=>i.childrenIndex),n.routesMeta.map(i=>i.childrenIndex)))}const ME=/^:[\w-]+$/,wE=3,bE=2,TE=1,AE=10,RE=-2,Qm=t=>t==="*";function CE(t,e){let n=t.split("/"),i=n.length;return n.some(Qm)&&(i+=RE),e&&(i+=bE),n.filter(r=>!Qm(r)).reduce((r,s)=>r+(ME.test(s)?wE:s===""?TE:AE),i)}function PE(t,e){return t.length===e.length&&t.slice(0,-1).every((i,r)=>i===e[r])?t[t.length-1]-e[e.length-1]:0}function NE(t,e,n){let{routesMeta:i}=t,r={},s="/",a=[];for(let o=0;o<i.length;++o){let l=i[o],u=o===i.length-1,h=s==="/"?e:e.slice(s.length)||"/",f=Mh({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},h),p=l.route;if(!f)return null;Object.assign(r,f.params),a.push({params:r,pathname:ar([s,f.pathname]),pathnameBase:OE(ar([s,f.pathnameBase])),route:p}),f.pathnameBase!=="/"&&(s=ar([s,f.pathnameBase]))}return a}function Mh(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,i]=LE(t.path,t.caseSensitive,t.end),r=e.match(n);if(!r)return null;let s=r[0],a=s.replace(/(.)\/+$/,"$1"),o=r.slice(1);return{params:i.reduce((u,h,f)=>{let{paramName:p,isOptional:x}=h;if(p==="*"){let y=o[f]||"";a=s.slice(0,s.length-y.length).replace(/(.)\/+$/,"$1")}const _=o[f];return x&&!_?u[p]=void 0:u[p]=(_||"").replace(/%2F/g,"/"),u},{}),pathname:s,pathnameBase:a,pattern:t}}function LE(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Zv(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let i=[],r="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(a,o,l)=>(i.push({paramName:o,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(i.push({paramName:"*"}),r+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?r+="\\/*$":t!==""&&t!=="/"&&(r+="(?:(?=\\/|$))"),[new RegExp(r,e?void 0:"i"),i]}function DE(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Zv(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function ta(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,i=t.charAt(n);return i&&i!=="/"?null:t.slice(n)||"/"}function IE(t,e){e===void 0&&(e="/");let{pathname:n,search:i="",hash:r=""}=typeof t=="string"?ua(t):t,s;return n?(n=e_(n),n.startsWith("/")?s=eg(n.substring(1),"/"):s=eg(n,e)):s=e,{pathname:s,search:FE(i),hash:kE(r)}}function eg(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(r=>{r===".."?n.length>1&&n.pop():r!=="."&&n.push(r)}),n.length>1?n.join("/"):"/"}function Vu(t,e,n,i){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function UE(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function op(t,e){let n=UE(t);return e?n.map((i,r)=>r===n.length-1?i.pathname:i.pathnameBase):n.map(i=>i.pathnameBase)}function lp(t,e,n,i){i===void 0&&(i=!1);let r;typeof t=="string"?r=ua(t):(r=vo({},t),gt(!r.pathname||!r.pathname.includes("?"),Vu("?","pathname","search",r)),gt(!r.pathname||!r.pathname.includes("#"),Vu("#","pathname","hash",r)),gt(!r.search||!r.search.includes("#"),Vu("#","search","hash",r)));let s=t===""||r.pathname==="",a=s?"/":r.pathname,o;if(a==null)o=n;else{let f=e.length-1;if(!i&&a.startsWith("..")){let p=a.split("/");for(;p[0]==="..";)p.shift(),f-=1;r.pathname=p.join("/")}o=f>=0?e[f]:"/"}let l=IE(r,o),u=a&&a!=="/"&&a.endsWith("/"),h=(s||a===".")&&n.endsWith("/");return!l.pathname.endsWith("/")&&(u||h)&&(l.pathname+="/"),l}const e_=t=>t.replace(/\/\/+/g,"/"),ar=t=>e_(t.join("/")),OE=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),FE=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,kE=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function BE(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const t_=["post","put","patch","delete"];new Set(t_);const jE=["get",...t_];new Set(jE);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function _o(){return _o=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)({}).hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},_o.apply(null,arguments)}const eu=O.createContext(null),n_=O.createContext(null),Di=O.createContext(null),tu=O.createContext(null),vr=O.createContext({outlet:null,matches:[],isDataRoute:!1}),i_=O.createContext(null);function zE(t,e){let{relative:n}=e===void 0?{}:e;da()||gt(!1);let{basename:i,navigator:r}=O.useContext(Di),{hash:s,pathname:a,search:o}=nu(t,{relative:n}),l=a;return i!=="/"&&(l=a==="/"?i:ar([i,a])),r.createHref({pathname:l,search:o,hash:s})}function da(){return O.useContext(tu)!=null}function _r(){return da()||gt(!1),O.useContext(tu).location}function r_(t){O.useContext(Di).static||O.useLayoutEffect(t)}function yr(){let{isDataRoute:t}=O.useContext(vr);return t?eM():HE()}function HE(){da()||gt(!1);let t=O.useContext(eu),{basename:e,future:n,navigator:i}=O.useContext(Di),{matches:r}=O.useContext(vr),{pathname:s}=_r(),a=JSON.stringify(op(r,n.v7_relativeSplatPath)),o=O.useRef(!1);return r_(()=>{o.current=!0}),O.useCallback(function(u,h){if(h===void 0&&(h={}),!o.current)return;if(typeof u=="number"){i.go(u);return}let f=lp(u,JSON.parse(a),s,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:ar([e,f.pathname])),(h.replace?i.replace:i.push)(f,h.state,h)},[e,i,a,s,t])}function nu(t,e){let{relative:n}=e===void 0?{}:e,{future:i}=O.useContext(Di),{matches:r}=O.useContext(vr),{pathname:s}=_r(),a=JSON.stringify(op(r,i.v7_relativeSplatPath));return O.useMemo(()=>lp(t,JSON.parse(a),s,n==="path"),[t,a,s,n])}function VE(t,e){return GE(t,e)}function GE(t,e,n,i){da()||gt(!1);let{navigator:r}=O.useContext(Di),{matches:s}=O.useContext(vr),a=s[s.length-1],o=a?a.params:{};a&&a.pathname;let l=a?a.pathnameBase:"/";a&&a.route;let u=_r(),h;if(e){var f;let m=typeof e=="string"?ua(e):e;l==="/"||(f=m.pathname)!=null&&f.startsWith(l)||gt(!1),h=m}else h=u;let p=h.pathname||"/",x=p;if(l!=="/"){let m=l.replace(/^\//,"").split("/");x="/"+p.replace(/^\//,"").split("/").slice(m.length).join("/")}let _=yE(t,{pathname:x}),y=YE(_&&_.map(m=>Object.assign({},m,{params:Object.assign({},o,m.params),pathname:ar([l,r.encodeLocation?r.encodeLocation(m.pathname).pathname:m.pathname]),pathnameBase:m.pathnameBase==="/"?l:ar([l,r.encodeLocation?r.encodeLocation(m.pathnameBase).pathname:m.pathnameBase])})),s,n,i);return e&&y?O.createElement(tu.Provider,{value:{location:_o({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Zi.Pop}},y):y}function WE(){let t=QE(),e=BE(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,r={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return O.createElement(O.Fragment,null,O.createElement("h2",null,"Unexpected Application Error!"),O.createElement("h3",{style:{fontStyle:"italic"}},e),n?O.createElement("pre",{style:r},n):null,null)}const XE=O.createElement(WE,null);class qE extends O.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?O.createElement(vr.Provider,{value:this.props.routeContext},O.createElement(i_.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function $E(t){let{routeContext:e,match:n,children:i}=t,r=O.useContext(eu);return r&&r.static&&r.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=n.route.id),O.createElement(vr.Provider,{value:e},i)}function YE(t,e,n,i){var r;if(e===void 0&&(e=[]),n===void 0&&(n=null),i===void 0&&(i=null),t==null){var s;if(!n)return null;if(n.errors)t=n.matches;else if((s=i)!=null&&s.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let a=t,o=(r=n)==null?void 0:r.errors;if(o!=null){let h=a.findIndex(f=>f.route.id&&(o==null?void 0:o[f.route.id])!==void 0);h>=0||gt(!1),a=a.slice(0,Math.min(a.length,h+1))}let l=!1,u=-1;if(n&&i&&i.v7_partialHydration)for(let h=0;h<a.length;h++){let f=a[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(u=h),f.route.id){let{loaderData:p,errors:x}=n,_=f.route.loader&&p[f.route.id]===void 0&&(!x||x[f.route.id]===void 0);if(f.route.lazy||_){l=!0,u>=0?a=a.slice(0,u+1):a=[a[0]];break}}}return a.reduceRight((h,f,p)=>{let x,_=!1,y=null,m=null;n&&(x=o&&f.route.id?o[f.route.id]:void 0,y=f.route.errorElement||XE,l&&(u<0&&p===0?(tM("route-fallback"),_=!0,m=null):u===p&&(_=!0,m=f.route.hydrateFallbackElement||null)));let d=e.concat(a.slice(0,p+1)),g=()=>{let v;return x?v=y:_?v=m:f.route.Component?v=O.createElement(f.route.Component,null):f.route.element?v=f.route.element:v=h,O.createElement($E,{match:f,routeContext:{outlet:h,matches:d,isDataRoute:n!=null},children:v})};return n&&(f.route.ErrorBoundary||f.route.errorElement||p===0)?O.createElement(qE,{location:n.location,revalidation:n.revalidation,component:y,error:x,children:g(),routeContext:{outlet:null,matches:d,isDataRoute:!0}}):g()},null)}var s_=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(s_||{}),a_=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(a_||{});function KE(t){let e=O.useContext(eu);return e||gt(!1),e}function ZE(t){let e=O.useContext(n_);return e||gt(!1),e}function JE(t){let e=O.useContext(vr);return e||gt(!1),e}function o_(t){let e=JE(),n=e.matches[e.matches.length-1];return n.route.id||gt(!1),n.route.id}function QE(){var t;let e=O.useContext(i_),n=ZE(),i=o_();return e!==void 0?e:(t=n.errors)==null?void 0:t[i]}function eM(){let{router:t}=KE(s_.UseNavigateStable),e=o_(a_.UseNavigateStable),n=O.useRef(!1);return r_(()=>{n.current=!0}),O.useCallback(function(r,s){s===void 0&&(s={}),n.current&&(typeof r=="number"?t.navigate(r):t.navigate(r,_o({fromRouteId:e},s)))},[t,e])}const tg={};function tM(t,e,n){tg[t]||(tg[t]=!0)}function nM(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function ng(t){let{to:e,replace:n,state:i,relative:r}=t;da()||gt(!1);let{future:s,static:a}=O.useContext(Di),{matches:o}=O.useContext(vr),{pathname:l}=_r(),u=yr(),h=lp(e,op(o,s.v7_relativeSplatPath),l,r==="path"),f=JSON.stringify(h);return O.useEffect(()=>u(JSON.parse(f),{replace:n,state:i,relative:r}),[u,f,r,n,i]),null}function Pn(t){gt(!1)}function iM(t){let{basename:e="/",children:n=null,location:i,navigationType:r=Zi.Pop,navigator:s,static:a=!1,future:o}=t;da()&&gt(!1);let l=e.replace(/^\/*/,"/"),u=O.useMemo(()=>({basename:l,navigator:s,static:a,future:_o({v7_relativeSplatPath:!1},o)}),[l,o,s,a]);typeof i=="string"&&(i=ua(i));let{pathname:h="/",search:f="",hash:p="",state:x=null,key:_="default"}=i,y=O.useMemo(()=>{let m=ta(h,l);return m==null?null:{location:{pathname:m,search:f,hash:p,state:x,key:_},navigationType:r}},[l,h,f,p,x,_,r]);return y==null?null:O.createElement(Di.Provider,{value:u},O.createElement(tu.Provider,{children:n,value:y}))}function rM(t){let{children:e,location:n}=t;return VE(wh(e),n)}new Promise(()=>{});function wh(t,e){e===void 0&&(e=[]);let n=[];return O.Children.forEach(t,(i,r)=>{if(!O.isValidElement(i))return;let s=[...e,r];if(i.type===O.Fragment){n.push.apply(n,wh(i.props.children,s));return}i.type!==Pn&&gt(!1),!i.props.index||!i.props.children||gt(!1);let a={id:i.props.id||s.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(a.children=wh(i.props.children,s)),n.push(a)}),n}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function bc(){return bc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)({}).hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},bc.apply(null,arguments)}function l_(t,e){if(t==null)return{};var n={};for(var i in t)if({}.hasOwnProperty.call(t,i)){if(e.indexOf(i)!==-1)continue;n[i]=t[i]}return n}function sM(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function aM(t,e){return t.button===0&&(!e||e==="_self")&&!sM(t)}function bh(t){return t===void 0&&(t=""),new URLSearchParams(typeof t=="string"||Array.isArray(t)||t instanceof URLSearchParams?t:Object.keys(t).reduce((e,n)=>{let i=t[n];return e.concat(Array.isArray(i)?i.map(r=>[n,r]):[[n,i]])},[]))}function oM(t,e){let n=bh(t);return e&&e.forEach((i,r)=>{n.has(r)||e.getAll(r).forEach(s=>{n.append(r,s)})}),n}const lM=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],cM=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],uM="6";try{window.__reactRouterVersion=uM}catch{}const dM=O.createContext({isTransitioning:!1}),hM="startTransition",ig=sS[hM];function fM(t){let{basename:e,children:n,future:i,window:r}=t,s=O.useRef();s.current==null&&(s.current=xE({window:r,v5Compat:!0}));let a=s.current,[o,l]=O.useState({action:a.action,location:a.location}),{v7_startTransition:u}=i||{},h=O.useCallback(f=>{u&&ig?ig(()=>l(f)):l(f)},[l,u]);return O.useLayoutEffect(()=>a.listen(h),[a,h]),O.useEffect(()=>nM(i),[i]),O.createElement(iM,{basename:e,children:n,location:o.location,navigationType:o.action,navigator:a,future:i})}const pM=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",mM=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,c_=O.forwardRef(function(e,n){let{onClick:i,relative:r,reloadDocument:s,replace:a,state:o,target:l,to:u,preventScrollReset:h,viewTransition:f}=e,p=l_(e,lM),{basename:x}=O.useContext(Di),_,y=!1;if(typeof u=="string"&&mM.test(u)&&(_=u,pM))try{let v=new URL(window.location.href),S=u.startsWith("//")?new URL(v.protocol+u):new URL(u),R=ta(S.pathname,x);S.origin===v.origin&&R!=null?u=R+S.search+S.hash:y=!0}catch{}let m=zE(u,{relative:r}),d=xM(u,{replace:a,state:o,target:l,preventScrollReset:h,relative:r,viewTransition:f});function g(v){i&&i(v),v.defaultPrevented||d(v)}return O.createElement("a",bc({},p,{href:_||m,onClick:y||s?i:g,ref:n,target:l}))}),si=O.forwardRef(function(e,n){let{"aria-current":i="page",caseSensitive:r=!1,className:s="",end:a=!1,style:o,to:l,viewTransition:u,children:h}=e,f=l_(e,cM),p=nu(l,{relative:f.relative}),x=_r(),_=O.useContext(n_),{navigator:y,basename:m}=O.useContext(Di),d=_!=null&&_M(p)&&u===!0,g=y.encodeLocation?y.encodeLocation(p).pathname:p.pathname,v=x.pathname,S=_&&_.navigation&&_.navigation.location?_.navigation.location.pathname:null;r||(v=v.toLowerCase(),S=S?S.toLowerCase():null,g=g.toLowerCase()),S&&m&&(S=ta(S,m)||S);const R=g!=="/"&&g.endsWith("/")?g.length-1:g.length;let w=v===g||!a&&v.startsWith(g)&&v.charAt(R)==="/",T=S!=null&&(S===g||!a&&S.startsWith(g)&&S.charAt(g.length)==="/"),P={isActive:w,isPending:T,isTransitioning:d},M=w?i:void 0,E;typeof s=="function"?E=s(P):E=[s,w?"active":null,T?"pending":null,d?"transitioning":null].filter(Boolean).join(" ");let C=typeof o=="function"?o(P):o;return O.createElement(c_,bc({},f,{"aria-current":M,className:E,ref:n,style:C,to:l,viewTransition:u}),typeof h=="function"?h(P):h)});var Th;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(Th||(Th={}));var rg;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(rg||(rg={}));function gM(t){let e=O.useContext(eu);return e||gt(!1),e}function xM(t,e){let{target:n,replace:i,state:r,preventScrollReset:s,relative:a,viewTransition:o}=e===void 0?{}:e,l=yr(),u=_r(),h=nu(t,{relative:a});return O.useCallback(f=>{if(aM(f,n)){f.preventDefault();let p=i!==void 0?i:wc(u)===wc(h);l(t,{replace:p,state:r,preventScrollReset:s,relative:a,viewTransition:o})}},[u,l,h,i,r,n,t,s,a,o])}function vM(t){let e=O.useRef(bh(t)),n=O.useRef(!1),i=_r(),r=O.useMemo(()=>oM(i.search,n.current?null:e.current),[i.search]),s=yr(),a=O.useCallback((o,l)=>{const u=bh(typeof o=="function"?o(r):o);n.current=!0,s("?"+u,l)},[s,r]);return[r,a]}function _M(t,e){e===void 0&&(e={});let n=O.useContext(dM);n==null&&gt(!1);let{basename:i}=gM(Th.useViewTransitionState),r=nu(t,{relative:e.relative});if(!n.isTransitioning)return!1;let s=ta(n.currentLocation.pathname,i)||n.currentLocation.pathname,a=ta(n.nextLocation.pathname,i)||n.nextLocation.pathname;return Mh(r.pathname,a)!=null||Mh(r.pathname,s)!=null}function u_(t,e){return function(){return t.apply(e,arguments)}}const{toString:yM}=Object.prototype,{getPrototypeOf:hr}=Object,{iterator:Co,toStringTag:d_}=Symbol,yo=(({hasOwnProperty:t})=>(e,n)=>t.call(e,n))(Object.prototype),h_=t=>typeof t=="string"&&(t==="__proto__"||t==="constructor"||t==="prototype"),f_=(t,e,n)=>t===Object.prototype||!n&&e===null,SM=t=>{if(!Object.isExtensible(t))return!1;const e=Object.getOwnPropertyNames(t);return Object.getOwnPropertySymbols&&e.push(...Object.getOwnPropertySymbols(t)),e.every(n=>{if(h_(n))return!1;const i=Object.getOwnPropertyDescriptor(t,n);return!!i&&i.configurable&&i.writable===!0})},So=(t,e)=>{let n=t;const i=[];for(;n!=null;){if(i.indexOf(n)!==-1)return!1;i.push(n);const r=hr(n);if(f_(n,r,n===t))return!1;if(yo(n,e))return!0;n=r}return!1},EM=(t,e)=>t!=null&&So(t,e)?t[e]:void 0,MM=t=>{if(t==null||typeof t!="object"&&typeof t!="function")return t;const e=hr(t);if(e===null&&SM(t))return t;const n=Object.create(null),i=Object.create(null),r=[];let s=t;for(;s!=null&&r.indexOf(s)===-1;){r.push(s);const a=s===t?e:hr(s);if(f_(s,a,s===t))break;const o=Object.getOwnPropertyNames(s);Object.getOwnPropertySymbols&&o.push(...Object.getOwnPropertySymbols(s));for(const l of o)h_(l)||yo(i,l)||(n[l]=t[l],i[l]=!0);s=a}return n},cp=(t=>e=>{const n=yM.call(e);return t[n]||(t[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),Bn=t=>(t=t.toLowerCase(),e=>cp(e)===t),iu=t=>e=>typeof e===t,{isArray:Yr}=Array,Kr=iu("undefined");function ha(t){return t!==null&&!Kr(t)&&t.constructor!==null&&!Kr(t.constructor)&&mn(t.constructor.isBuffer)&&t.constructor.isBuffer(t)}const p_=Bn("ArrayBuffer");function wM(t){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(t):e=t&&t.buffer&&p_(t.buffer),e}const bM=iu("string"),mn=iu("function"),m_=iu("number"),fa=t=>t!==null&&typeof t=="object",TM=t=>t===!0||t===!1,Vl=t=>{if(!fa(t))return!1;const e=hr(t);return(e===null||e===Object.prototype||hr(e)===null)&&!So(t,d_)&&!So(t,Co)},AM=t=>{if(!fa(t)||ha(t))return!1;try{return Object.keys(t).length===0&&Object.getPrototypeOf(t)===Object.prototype}catch{return!1}},RM=Bn("Date"),CM=Bn("File"),PM=t=>!!(t&&typeof t.uri<"u"),NM=t=>t&&typeof t.getParts<"u",LM=Bn("Blob"),DM=Bn("FileList"),IM=Bn("Set"),UM=t=>fa(t)&&mn(t.pipe);function OM(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const sg=OM(),ag=typeof sg.FormData<"u"?sg.FormData:void 0,FM=t=>{if(!t)return!1;if(ag&&t instanceof ag)return!0;const e=hr(t);if(!e||e===Object.prototype||!mn(t.append))return!1;const n=cp(t);return n==="formdata"||n==="object"&&mn(t.toString)&&t.toString()==="[object FormData]"},kM=Bn("URLSearchParams"),[BM,jM,zM,HM]=["ReadableStream","Request","Response","Headers"].map(Bn),VM=t=>t.trim?t.trim():t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Po(t,e,{allOwnKeys:n=!1}={}){if(t===null||typeof t>"u")return;let i,r;if(typeof t!="object"&&(t=[t]),Yr(t))for(i=0,r=t.length;i<r;i++)e.call(null,t[i],i,t);else{if(ha(t))return;const s=n?Object.getOwnPropertyNames(t):Object.keys(t),a=s.length;let o;for(i=0;i<a;i++)o=s[i],e.call(null,t[o],o,t)}}function g_(t,e){if(ha(t))return null;e=e.toLowerCase();const n=Object.keys(t);let i=n.length,r;for(;i-- >0;)if(r=n[i],e===r.toLowerCase())return r;return null}const Fr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,x_=t=>!Kr(t)&&t!==Fr;function Ah(...t){const{caseless:e,skipUndefined:n}=x_(this)&&this||{},i={},r=(s,a)=>{if(a==="__proto__"||a==="constructor"||a==="prototype")return;const o=e&&typeof a=="string"&&g_(i,a)||a,l=yo(i,o)?i[o]:void 0;Vl(l)&&Vl(s)?i[o]=Ah(l,s):Vl(s)?i[o]=Ah({},s):Yr(s)?i[o]=s.slice():(!n||!Kr(s))&&(i[o]=s)};for(let s=0,a=t.length;s<a;s++){const o=t[s];if(!o||ha(o)||(Po(o,r),typeof o!="object"||Yr(o)))continue;const l=Object.getOwnPropertySymbols(o);for(let u=0;u<l.length;u++){const h=l[u];tw.call(o,h)&&r(o[h],h)}}return i}const GM=(t,e,n,{allOwnKeys:i}={})=>(Po(e,(r,s)=>{n&&mn(r)?Object.defineProperty(t,s,{__proto__:null,value:u_(r,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(t,s,{__proto__:null,value:r,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:i}),t),WM=t=>(t.charCodeAt(0)===65279&&(t=t.slice(1)),t),XM=(t,e,n,i)=>{t.prototype=Object.create(e.prototype,i),Object.defineProperty(t.prototype,"constructor",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(t,"super",{__proto__:null,value:e.prototype}),n&&Object.assign(t.prototype,n)},qM=(t,e,n,i)=>{let r,s,a;const o={};if(e=e||{},t==null)return e;do{for(r=Object.getOwnPropertyNames(t),s=r.length;s-- >0;)a=r[s],(!i||i(a,t,e))&&!o[a]&&(e[a]=t[a],o[a]=!0);t=n!==!1&&hr(t)}while(t&&(!n||n(t,e))&&t!==Object.prototype);return e},$M=(t,e,n)=>{t=String(t),(n===void 0||n>t.length)&&(n=t.length),n-=e.length;const i=t.indexOf(e,n);return i!==-1&&i===n},YM=t=>{if(!t)return null;if(Yr(t))return t;let e=t.length;if(!m_(e))return null;const n=new Array(e);for(;e-- >0;)n[e]=t[e];return n},KM=(t=>e=>t&&e instanceof t)(typeof Uint8Array<"u"&&hr(Uint8Array)),ZM=(t,e)=>{const i=(t&&t[Co]).call(t);let r;for(;(r=i.next())&&!r.done;){const s=r.value;e.call(t,s[0],s[1])}},JM=(t,e)=>{let n;const i=[];for(;(n=t.exec(e))!==null;)i.push(n);return i},QM=Bn("HTMLFormElement"),ew=t=>t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,i,r){return i.toUpperCase()+r}),{propertyIsEnumerable:tw}=Object.prototype,nw=Bn("RegExp"),v_=(t,e)=>{const n=Object.getOwnPropertyDescriptors(t),i={};Po(n,(r,s)=>{let a;(a=e(r,s,t))!==!1&&(i[s]=a||r)}),Object.defineProperties(t,i)},iw=t=>{v_(t,(e,n)=>{if(mn(t)&&["arguments","caller","callee"].includes(n))return!1;const i=t[n];if(mn(i)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},rw=(t,e)=>{const n={},i=r=>{r.forEach(s=>{n[s]=!0})};return Yr(t)?i(t):i(String(t).split(e)),n},sw=()=>{},aw=(t,e)=>t!=null&&Number.isFinite(t=+t)?t:e;function ow(t){return!!(t&&mn(t.append)&&t[d_]==="FormData"&&t[Co])}const lw=t=>{const e=new WeakSet,n=i=>{if(fa(i)){if(e.has(i))return;if(ha(i))return i;if(!("toJSON"in i)){e.add(i);let r;if(IM(i)){r=[];for(const s of i){const a=n(s);!Kr(a)&&r.push(a)}}else r=Yr(i)?[]:{},Po(i,(s,a)=>{const o=n(s);!Kr(o)&&(r[a]=o)});return e.delete(i),r}}return i};return n(t)},cw=Bn("AsyncFunction"),uw=t=>t&&(fa(t)||mn(t))&&mn(t.then)&&mn(t.catch),__=((t,e)=>t?setImmediate:e?((n,i)=>(Fr.addEventListener("message",({source:r,data:s})=>{r===Fr&&s===n&&i.length&&i.shift()()},!1),r=>{i.push(r),Fr.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",mn(Fr.postMessage)),dw=typeof queueMicrotask<"u"?queueMicrotask.bind(Fr):typeof process<"u"&&process.nextTick||__,y_=t=>t!=null&&mn(t[Co]),hw=t=>t!=null&&So(t,Co)&&y_(t),D={isArray:Yr,isArrayBuffer:p_,isBuffer:ha,isFormData:FM,isArrayBufferView:wM,isString:bM,isNumber:m_,isBoolean:TM,isObject:fa,isPlainObject:Vl,isEmptyObject:AM,isReadableStream:BM,isRequest:jM,isResponse:zM,isHeaders:HM,isUndefined:Kr,isDate:RM,isFile:CM,isReactNativeBlob:PM,isReactNative:NM,isBlob:LM,isRegExp:nw,isFunction:mn,isStream:UM,isURLSearchParams:kM,isTypedArray:KM,isFileList:DM,forEach:Po,merge:Ah,extend:GM,trim:VM,stripBOM:WM,inherits:XM,toFlatObject:qM,kindOf:cp,kindOfTest:Bn,endsWith:$M,toArray:YM,forEachEntry:ZM,matchAll:JM,isHTMLForm:QM,hasOwnProperty:yo,hasOwnProp:yo,hasOwnInPrototypeChain:So,getSafeProp:EM,toSafeFlatObject:MM,reduceDescriptors:v_,freezeMethods:iw,toObjectSet:rw,toCamelCase:ew,noop:sw,toFiniteNumber:aw,findKey:g_,global:Fr,isContextDefined:x_,isSpecCompliantForm:ow,toJSONObject:lw,isAsyncFn:cw,isThenable:uw,setImmediate:__,asap:dw,isIterable:y_,isSafeIterable:hw},fw=D.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),pw=t=>{const e={};let n,i,r;return t&&t.split(`
`).forEach(function(a){r=a.indexOf(":"),n=a.substring(0,r).trim().toLowerCase(),i=a.substring(r+1).trim();const o=D.hasOwnProp(e,n);!n||o&&D.hasOwnProp(fw,n)||(n==="set-cookie"?o?e[n].push(i):e[n]=[i]:e[n]=o?e[n]+", "+i:i)}),e};function mw(t){let e=0,n=t.length;for(;e<n;){const i=t.charCodeAt(e);if(i!==9&&i!==32)break;e+=1}for(;n>e;){const i=t.charCodeAt(n-1);if(i!==9&&i!==32)break;n-=1}return e===0&&n===t.length?t:t.slice(e,n)}const gw=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),xw=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function up(t,e){return D.isArray(t)?t.map(n=>up(n,e)):mw(String(t).replace(e,""))}const vw=t=>up(t,gw),_w=t=>up(t,xw);function S_(t){const e=Object.create(null);return D.forEach(t.toJSON(),(n,i)=>{e[i]=_w(n)}),e}const og=Symbol("internals");function Ta(t){return t&&String(t).trim().toLowerCase()}function Gl(t){return t===!1||t==null?t:D.isArray(t)?t.map(Gl):vw(String(t))}function yw(t){const e=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let i;for(;i=n.exec(t);)e[i[1]]=i[2];return e}const Sw=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function Gu(t){let e=0,n=t.length;for(;e<n;){const i=t.charCodeAt(e);if(i!==9&&i!==32)break;e+=1}for(;n>e;){const i=t.charCodeAt(n-1);if(i!==9&&i!==32)break;n-=1}return e===0&&n===t.length?t:t.slice(e,n)}function Ew(t){const e=t.length-1;if(e<1||t.charCodeAt(0)!==34||t.charCodeAt(e)!==34)return t;let n="";for(let i=1;i<e;i++){const r=t.charCodeAt(i);if(r===34||r===92&&(i+=1,i>=e))return t;n+=t[i]}return n}function Mw(t){const e=Object.create(null),n=String(t);let i=0,r=!1,s=!1;function a(o){const l=Gu(n.slice(i,o)),u=l.indexOf("=");if(u<1)return;const h=Gu(l.slice(0,u));if(!Sw.test(h))return;const f=h.toLowerCase();if(f==="__proto__"||f==="constructor"||f==="prototype")return;const p=Gu(l.slice(u+1));e[f]=Ew(p)}for(let o=0;o<n.length;o++){const l=n.charCodeAt(o);r?s?s=!1:l===92?s=!0:l===34&&(r=!1):l===34?r=!0:(l===44||l===59)&&(a(o),i=o+1)}return a(n.length),e}const ww=t=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(t.trim());function Wu(t,e,n,i,r){if(D.isFunction(i))return i.call(this,e,n);if(r&&(e=n),!!D.isString(e)){if(D.isString(i))return e.indexOf(i)!==-1;if(D.isRegExp(i))return i.test(e)}}function bw(t){return t.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,n,i)=>n.toUpperCase()+i)}function Tw(t,e){const n=D.toCamelCase(" "+e);["get","set","has"].forEach(i=>{Object.defineProperty(t,i+n,{__proto__:null,value:function(r,s,a){return this[i].call(this,e,r,s,a)},configurable:!0})})}let Kt=class{constructor(e){e&&this.set(e)}set(e,n,i){const r=this;function s(o,l,u){const h=Ta(l);if(!h)return;const f=D.findKey(r,h);(!f||r[f]===void 0||u===!0||u===void 0&&r[f]!==!1)&&(r[f||l]=Gl(o))}const a=(o,l)=>D.forEach(o,(u,h)=>s(u,h,l));if(D.isPlainObject(e)||e instanceof this.constructor)a(e,n);else if(D.isString(e)&&(e=e.trim())&&!ww(e))a(pw(e),n);else if(D.isObject(e)&&D.isSafeIterable(e)){let o=Object.create(null),l,u;for(const h of e){if(!D.isArray(h))throw new TypeError("Object iterator must return a key-value pair");u=h[0],D.hasOwnProp(o,u)?(l=o[u],o[u]=D.isArray(l)?[...l,h[1]]:[l,h[1]]):o[u]=h[1]}a(o,n)}else e!=null&&s(n,e,i);return this}get(e,n){if(e=Ta(e),e){const i=D.findKey(this,e);if(i){const r=this[i];if(!n)return r;if(n===!0)return yw(r);if(D.isFunction(n))return n.call(this,r,i);if(D.isRegExp(n))return n.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,n){if(e=Ta(e),e){const i=D.findKey(this,e);return!!(i&&this[i]!==void 0&&(!n||Wu(this,this[i],i,n)))}return!1}delete(e,n){const i=this;let r=!1;function s(a){if(a=Ta(a),a){const o=D.findKey(i,a);o&&(!n||Wu(i,i[o],o,n))&&(delete i[o],r=!0)}}return D.isArray(e)?e.forEach(s):s(e),r}clear(e){const n=Object.keys(this);let i=n.length,r=!1;for(;i--;){const s=n[i];(!e||Wu(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const n=this,i={};return D.forEach(this,(r,s)=>{const a=D.findKey(i,s);if(a){n[a]=Gl(r),delete n[s];return}const o=e?bw(s):String(s).trim();o!==s&&delete n[s],n[o]=Gl(r),i[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const n=Object.create(null);return D.forEach(this,(i,r)=>{i!=null&&i!==!1&&(n[r]=e&&D.isArray(i)?i.join(", "):i)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,n])=>e+": "+n).join(`
`)}getSetCookie(){const e=this.get("set-cookie");return D.isArray(e)?e:e==null||e===!1?[]:[e]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static parseParameters(e){return Mw(e)}static concat(e,...n){const i=new this(e);return n.forEach(r=>i.set(r)),i}static accessor(e){const i=(this[og]=this[og]={accessors:{}}).accessors,r=this.prototype;function s(a){const o=Ta(a);i[o]||(Tw(r,a),i[o]=!0)}return D.isArray(e)?e.forEach(s):s(e),this}};Kt.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);D.reduceDescriptors(Kt.prototype,({value:t},e)=>{let n=e[0].toUpperCase()+e.slice(1);return{get:()=>t,set(i){this[n]=i}}});D.freezeMethods(Kt);const Tc="[REDACTED ****]";function Aw(t){if(D.hasOwnProp(t,"toJSON"))return!0;let e=Object.getPrototypeOf(t);for(;e&&e!==Object.prototype;){if(D.hasOwnProp(e,"toJSON"))return!0;e=Object.getPrototypeOf(e)}return!1}function Rw(t,e){const n=new Set(e.map(s=>String(s).toLowerCase())),i=[],r=s=>{if(s===null||typeof s!="object"||D.isBuffer(s))return s;if(i.indexOf(s)!==-1)return;s instanceof Kt&&(s=s.toJSON()),i.push(s);let a;if(D.isArray(s))a=[],s.forEach((o,l)=>{const u=r(o);D.isUndefined(u)||(a[l]=u)});else{if(!D.isPlainObject(s)&&Aw(s))return i.pop(),s;a=Object.create(null);for(const[o,l]of Object.entries(s)){const u=n.has(o.toLowerCase())?Tc:r(l);D.isUndefined(u)||(a[o]=u)}}return i.pop(),a};return r(t)}function lg(t){try{return String(t)}catch{return""}}function Cw(t){return t.errors.map(n=>{try{return n&&n.message?lg(n.message):lg(n)}catch{return""}}).filter(Boolean).join("; ")||t.name||"AggregateError"}let me=class E_ extends Error{static from(e,n,i,r,s,a){let o=e.message;!o&&D.isArray(e.errors)&&e.errors.length&&(o=Cw(e));const l=new E_(o,n||e.code,i,r,s);return Object.defineProperty(l,"cause",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),l.name=e.name,e.status!=null&&l.status==null&&(l.status=e.status),a&&Object.assign(l,a),l}constructor(e,n,i,r,s){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,n&&(this.code=n),i&&(this.config=i),r&&(this.request=r),s&&(this.response=s,this.status=s.status)}toJSON(){const e=this.config,n=e&&D.hasOwnProp(e,"redact")?e.redact:void 0,i=D.isArray(n)&&n.length>0?Rw(e,n):D.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:i,code:this.code,status:this.status}}};me.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";me.ERR_BAD_OPTION="ERR_BAD_OPTION";me.ECONNABORTED="ECONNABORTED";me.ETIMEDOUT="ETIMEDOUT";me.ECONNREFUSED="ECONNREFUSED";me.ERR_NETWORK="ERR_NETWORK";me.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";me.ERR_DEPRECATED="ERR_DEPRECATED";me.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";me.ERR_BAD_REQUEST="ERR_BAD_REQUEST";me.ERR_CANCELED="ERR_CANCELED";me.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";me.ERR_INVALID_URL="ERR_INVALID_URL";me.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const Pw=null,M_=100;function Rh(t){return D.isPlainObject(t)||D.isArray(t)}function w_(t){return D.endsWith(t,"[]")?t.slice(0,-2):t}function Xu(t,e,n){return t?t.concat(e).map(function(r,s){return r=w_(r),!n&&s?"["+r+"]":r}).join(n?".":""):e}function Nw(t){return D.isArray(t)&&!t.some(Rh)}const Lw=D.toFlatObject(D,{},null,function(e){return/^is[A-Z]/.test(e)});function ru(t,e,n){if(!D.isObject(t))throw new TypeError("target must be an object");e=e||new FormData;const i=(g,v)=>{const S=D.getSafeProp(n,g);return D.isUndefined(S)?v:S},r=i("metaTokens",!0),s=i("visitor")||y,a=i("dots",!1),o=i("indexes",!1),l=i("Blob")||typeof Blob<"u"&&Blob,u=i("maxDepth",M_),h=l&&D.isSpecCompliantForm(e),f=[];if(!D.isFunction(s))throw new TypeError("visitor must be a function");function p(g){if(g===null)return"";if(D.isDate(g))return g.toISOString();if(D.isBoolean(g))return g.toString();if(!h&&D.isBlob(g))throw new me("Blob is not supported. Use a Buffer instead.");if(D.isArrayBuffer(g)||D.isTypedArray(g)){if(h&&typeof l=="function")return new l([g]);throw new me("Blob is not supported. Use a Buffer instead.",me.ERR_NOT_SUPPORT)}return g}function x(g){if(g>u)throw new me("Object is too deeply nested ("+g+" levels). Max depth: "+u,me.ERR_FORM_DATA_DEPTH_EXCEEDED)}function _(g,v){if(u===1/0)return JSON.stringify(g);const S=[];return JSON.stringify(g,function(w,T){if(!D.isObject(T))return T;for(;S.length&&S[S.length-1]!==this;)S.pop();return S.push(T),x(v+S.length-1),T})}function y(g,v,S){let R=g;if(D.isReactNative(e)&&D.isReactNativeBlob(g))return e.append(Xu(S,v,a),p(g)),!1;if(g&&!S&&typeof g=="object"){if(D.endsWith(v,"{}"))v=r?v:v.slice(0,-2),g=_(g,1);else if(D.isArray(g)&&Nw(g)||(D.isFileList(g)||D.endsWith(v,"[]"))&&(R=D.toArray(g)))return v=w_(v),R.forEach(function(T,P){!(D.isUndefined(T)||T===null)&&e.append(o===!0?Xu([v],P,a):o===null?v:v+"[]",p(T))}),!1}return Rh(g)?!0:(e.append(Xu(S,v,a),p(g)),!1)}const m=Object.assign(Lw,{defaultVisitor:y,convertValue:p,isVisitable:Rh});function d(g,v,S=0){if(!D.isUndefined(g)){if(x(S),f.indexOf(g)!==-1)throw new Error("Circular reference detected in "+v.join("."));f.push(g),D.forEach(g,function(w,T){(!(D.isUndefined(w)||w===null)&&s.call(e,w,D.isString(T)?T.trim():T,v,m))===!0&&d(w,v?v.concat(T):[T],S+1)}),f.pop()}}if(!D.isObject(t))throw new TypeError("data must be an object");return d(t),e}function cg(t){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(t).replace(/[!'()~]|%20/g,function(i){return e[i]})}function dp(t,e){this._pairs=[],t&&ru(t,this,e)}const b_=dp.prototype;b_.append=function(e,n){this._pairs.push([e,n])};b_.toString=function(e){const n=e?i=>e.call(this,i,cg):cg;return this._pairs.map(function(r){return n(r[0])+"="+n(r[1])},"").join("&")};function Dw(t){return encodeURIComponent(t).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function T_(t,e,n){if(!e)return t;t=t||"";const i=D.isFunction(n)?{serialize:n}:n,r=D.getSafeProp(i,"encode")||Dw,s=D.getSafeProp(i,"serialize");let a;if(s?a=s(e,i):a=D.isURLSearchParams(e)?e.toString():new dp(e,i).toString(r),a){const o=t.indexOf("#");o!==-1&&(t=t.slice(0,o)),t+=(t.indexOf("?")===-1?"?":"&")+a}return t}const Aa=Symbol("internals");function A_(t){return t?t.length:0}function ug(t){if(t)for(;t.length&&t[t.length-1]===null;)t.pop()}function Ra(t,e){const n=t.handlers,i=A_(n);n!==e.handlersRef?(e.handlersRef=n,e.handlerEntries.clear()):i!==e.handlersLength&&(i?e.handlerEntries.forEach(function(s,a){n[s.index]!==s.handler&&e.handlerEntries.delete(a)}):e.handlerEntries.clear()),e.handlersLength=i}class dg{constructor(){this.handlers=[],this[Aa]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(e,n,i){const r={fulfilled:e,rejected:n,synchronous:i?i.synchronous:!1,runWhen:i?i.runWhen:null},s=this[Aa];this.handlers==null&&(this.handlers=[]),Ra(this,s);const a=s.nextId++;return this.handlers.push(r),s.handlerEntries.set(a,{handler:r,index:this.handlers.length-1}),s.handlersLength=this.handlers.length,a}eject(e){const n=this[Aa];Ra(this,n);const i=n.handlerEntries.get(e);if(i){if(n.handlerEntries.delete(e),this.handlers[i.index]!==i.handler)return;this.handlers[i.index]=null,n.iterationDepth||(ug(this.handlers),n.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],Ra(this,this[Aa]))}forEach(e){const n=this[Aa];Ra(this,n),n.iterationDepth++;try{D.forEach(this.handlers,function(r){r!==null&&e(r)})}finally{--n.iterationDepth||(Ra(this,n),ug(this.handlers),n.handlersLength=A_(this.handlers))}}}const hp={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},Iw=typeof URLSearchParams<"u"?URLSearchParams:dp,Uw=typeof FormData<"u"?FormData:null,Ow=typeof Blob<"u"?Blob:null,Fw={isBrowser:!0,classes:{URLSearchParams:Iw,FormData:Uw,Blob:Ow},protocols:["http","https","file","blob","url","data"]},fp=typeof window<"u"&&typeof document<"u",Ch=typeof navigator=="object"&&navigator||void 0,kw=fp&&(!Ch||["ReactNative","NativeScript","NS"].indexOf(Ch.product)<0),Bw=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",jw=fp&&window.location.href||"http://localhost",zw=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:fp,hasStandardBrowserEnv:kw,hasStandardBrowserWebWorkerEnv:Bw,navigator:Ch,origin:jw},Symbol.toStringTag,{value:"Module"})),Ot={...zw,...Fw};function Hw(t,e){return ru(t,new Ot.classes.URLSearchParams,{visitor:function(n,i,r,s){return Ot.isNode&&D.isBuffer(n)?(this.append(i,n.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)},...e})}const hg=M_;function R_(t){if(t>hg)throw new me("FormData field is too deeply nested ("+t+" levels). Max depth: "+hg,me.ERR_FORM_DATA_DEPTH_EXCEEDED)}function Vw(t){const e=[],n=/[^.[\]]+|\[([^.[\]]*)]/g;let i;for(;(i=n.exec(t))!==null;)R_(e.length),e.push(i[0]==="[]"?"":i[1]||i[0]);return e}function Gw(t){const e={},n=Object.keys(t);let i;const r=n.length;let s;for(i=0;i<r;i++)s=n[i],e[s]=t[s];return e}function C_(t){function e(n,i,r,s){R_(s);let a=n[s++];if(a==="__proto__")return!0;const o=Number.isFinite(+a),l=s>=n.length;return a=!a&&D.isArray(r)?r.length:a,l?(D.hasOwnProp(r,a)?r[a]=D.isArray(r[a])?r[a].concat(i):[r[a],i]:r[a]=i,!o):((!D.hasOwnProp(r,a)||!D.isObject(r[a]))&&(r[a]=[]),e(n,i,r[a],s)&&D.isArray(r[a])&&(r[a]=Gw(r[a])),!o)}if(D.isFormData(t)&&D.isFunction(t.entries)){const n={};return D.forEachEntry(t,(i,r)=>{e(Vw(i),r,n,0)}),n}return null}const P_=Object.freeze(["get","delete","head","options","post","put","patch","purge","link","unlink","query"]),as=(t,e)=>t!=null&&D.hasOwnProp(t,e)?t[e]:void 0;function Ww(t,e,n){if(D.isString(t))try{return(e||JSON.parse)(t),D.trim(t)}catch(i){if(i.name!=="SyntaxError")throw i}return(n||JSON.stringify)(t)}const No={transitional:hp,adapter:["xhr","http","fetch"],transformRequest:[function(e,n){const i=n.getContentType()||"",r=i.indexOf("application/json")>-1,s=D.isObject(e);if(s&&D.isHTMLForm(e)&&(e=new FormData(e)),D.isFormData(e))return r?JSON.stringify(C_(e)):e;if(D.isArrayBuffer(e)||D.isBuffer(e)||D.isStream(e)||D.isFile(e)||D.isBlob(e)||D.isReadableStream(e))return e;if(D.isArrayBufferView(e))return e.buffer;if(D.isURLSearchParams(e))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let o;if(s){const l=as(this,"formSerializer");if(i.indexOf("application/x-www-form-urlencoded")>-1)return Hw(e,l).toString();if((o=D.isFileList(e))||i.indexOf("multipart/form-data")>-1){const u=as(this,"env"),h=u&&u.FormData;return ru(o?{"files[]":e}:e,h&&new h,l)}}return s||r?(n.setContentType("application/json",!1),Ww(e)):e}],transformResponse:[function(e){const n=as(this,"transitional")||No.transitional,i=n&&n.forcedJSONParsing,r=as(this,"responseType"),s=r==="json";if(D.isResponse(e)||D.isReadableStream(e))return e;if(e&&D.isString(e)&&(i&&!r||s)){const o=!(n&&n.silentJSONParsing)&&s;try{return JSON.parse(e,as(this,"parseReviver"))}catch(l){if(o)throw l.name==="SyntaxError"?me.from(l,me.ERR_BAD_RESPONSE,this,null,as(this,"response")):l}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Ot.classes.FormData,Blob:Ot.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};D.forEach(P_,t=>{No.headers[t]={}});function qu(t,e){const n=this||No,i=e||n,r=Kt.from(i.headers);let s=i.data;return D.forEach(t,function(o){s=o.call(n,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function N_(t){return!!(t&&t.__CANCEL__)}let Lo=class extends me{constructor(e,n,i){super(e??"canceled",me.ERR_CANCELED,n,i),this.name="CanceledError",this.__CANCEL__=!0}};function L_(t,e,n){const i=n.config.validateStatus;!n.status||!i||i(n.status)?t(n):e(new me("Request failed with status code "+n.status,n.status>=400&&n.status<500?me.ERR_BAD_REQUEST:me.ERR_BAD_RESPONSE,n.config,n.request,n))}const Xw=/[\t\n\r]/g;function D_(t){if(typeof t!="string")return t;let e=0;for(;e<t.length&&t.charCodeAt(e)<=32;)e++;return t.slice(e).replace(Xw,"")}function $u(t){const e=/^([-+\w]{1,25}):(?:\/\/)?/.exec(t);return e&&e[1]||""}function qw(t,e){t=t||10;const n=new Array(t),i=new Array(t);let r=0,s=0,a;return e=e!==void 0?e:1e3,function(l){const u=Date.now(),h=i[s];a||(a=u),n[r]=l,i[r]=u;let f=s,p=0;for(;f!==r;)p+=n[f++],f=f%t;if(r=(r+1)%t,r===s&&(s=(s+1)%t),u-a<e)return;const x=h&&u-h;return x?Math.round(p*1e3/x):void 0}}function $w(t,e){let n=0,i=1e3/e,r,s;const a=(h,f=Date.now())=>{n=f,r=null,s&&(clearTimeout(s),s=null),t(...h)};return[(...h)=>{const f=Date.now(),p=f-n;p>=i?a(h,f):(r=h,s||(s=setTimeout(()=>{s=null,a(r)},i-p)))},()=>r&&a(r),(...h)=>a(h)]}const Ac=(t,e,n=3)=>{let i=0;const r=qw(50,250);return $w(s=>{if(!s||!D.isNumber(s.loaded))return;const a=s.loaded,o=s.lengthComputable?s.total:void 0,l=Math.max(0,o!=null?Math.min(a,o):a),u=Math.max(0,l-i),h=r(u);i=Math.max(i,l);const f={loaded:l,total:o,progress:o?l/o:void 0,bytes:u,rate:h||void 0,estimated:h&&o?(o-l)/h:void 0,event:s,lengthComputable:o!=null,[e?"download":"upload"]:!0};t(f)},n)},fg=(t,e)=>{const n=t!=null;return[i=>e[0]({lengthComputable:n,total:t,loaded:i}),e[1]]},pg=(t,e=D.asap)=>(...n)=>e(()=>t(...n)),Yw=Ot.hasStandardBrowserEnv?((t,e)=>n=>(n=new URL(n,Ot.origin),t.protocol===n.protocol&&t.host===n.host&&(e||t.port===n.port)))(new URL(Ot.origin),Ot.navigator&&/(msie|trident)/i.test(Ot.navigator.userAgent)):()=>!0,Kw=Ot.hasStandardBrowserEnv?{write(t,e,n,i,r,s,a){if(typeof document>"u")return;const o=[`${t}=${encodeURIComponent(e)}`];D.isNumber(n)&&o.push(`expires=${new Date(n).toUTCString()}`),D.isString(i)&&o.push(`path=${i}`),D.isString(r)&&o.push(`domain=${r}`),s===!0&&o.push("secure"),D.isString(a)&&o.push(`SameSite=${a}`),document.cookie=o.join("; ")},read(t){if(typeof document>"u")return null;const e=document.cookie.split(";");for(let n=0;n<e.length;n++){const i=e[n].replace(/^\s+/,""),r=i.indexOf("=");if(r!==-1&&i.slice(0,r)===t)try{return decodeURIComponent(i.slice(r+1))}catch{return i.slice(r+1)}}return null},remove(t){this.write(t,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function Zw(t){return typeof t!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t)}function Jw(t,e){if(!e)return t;let n=t.length;for(;n>0&&t.charCodeAt(n-1)===47;)n--;return t.slice(0,n)+"/"+e.replace(/^\/+/,"")}const Qw=/^https?:(?!\/\/)/i;function eb(t){return t&&t.replace(/(^|&)([^=&]*=)?[^&]+/g,(e,n,i="")=>`${n}${i}${Tc}`)}function tb(t){const e=t.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${Tc}@`),n=e.indexOf("#"),r=(n===-1?e:e.slice(0,n)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${Tc}`);return n===-1?r:`${r}#${eb(e.slice(n+1))}`}function mg(t,e){if(typeof t=="string"){const n=D_(t);if(Qw.test(n))throw new me(`Invalid URL ${JSON.stringify(tb(n))}: missing "//" after protocol`,me.ERR_INVALID_URL,e)}}function I_(t,e,n,i){mg(e,i);let r=!Zw(e);return t&&(r||n===!1)?(mg(t,i),Jw(t,e)):e}const gg=t=>t instanceof Kt?{...t}:t,nb=t=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(t).concat(Object.getOwnPropertySymbols(t).filter(e=>Object.getOwnPropertyDescriptor(t,e).enumerable)):Object.keys(t);function Zr(t,e){t=t||{},e=e||{};const n=Object.create(null);Object.defineProperty(n,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function i(h,f,p,x){return D.isPlainObject(h)&&D.isPlainObject(f)?D.merge.call({caseless:x},h,f):D.isPlainObject(f)?D.merge({},f):D.isArray(f)?f.slice():f}function r(h,f,p,x){if(D.isUndefined(f)){if(!D.isUndefined(h))return i(void 0,h,p,x)}else return i(h,f,p,x)}function s(h,f){if(!D.isUndefined(f))return i(void 0,f)}function a(h,f){if(D.isUndefined(f)){if(!D.isUndefined(h))return i(void 0,h)}else return i(void 0,f)}function o(h){const f=D.hasOwnProp(e,"transitional")?e.transitional:void 0;if(!D.isUndefined(f))if(D.isPlainObject(f)){if(D.hasOwnProp(f,h))return f[h]}else return;const p=D.hasOwnProp(t,"transitional")?t.transitional:void 0;if(D.isPlainObject(p)&&D.hasOwnProp(p,h))return p[h]}function l(h,f,p){if(D.hasOwnProp(e,p))return i(h,f);if(D.hasOwnProp(t,p))return i(void 0,h)}const u={url:s,method:s,data:s,baseURL:a,transformRequest:a,transformResponse:a,paramsSerializer:a,timeout:a,timeoutErrorMessage:a,withCredentials:a,withXSRFToken:a,adapter:a,responseType:a,xsrfCookieName:a,xsrfHeaderName:a,onUploadProgress:a,onDownloadProgress:a,decompress:a,maxContentLength:a,maxBodyLength:a,beforeRedirect:a,transport:a,httpAgent:a,httpsAgent:a,cancelToken:a,socketPath:a,allowedSocketPaths:a,responseEncoding:a,validateStatus:l,headers:(h,f,p)=>r(gg(h),gg(f),p,!0)};return D.forEach(nb({...t,...e}),function(f){if(f==="__proto__"||f==="constructor"||f==="prototype")return;const p=D.hasOwnProp(u,f)?u[f]:r,x=D.hasOwnProp(t,f)?t[f]:void 0,_=D.hasOwnProp(e,f)?e[f]:void 0,y=p(x,_,f);D.isUndefined(y)&&p!==l||(n[f]=y)}),D.hasOwnProp(e,"validateStatus")&&D.isUndefined(e.validateStatus)&&o("validateStatusUndefinedResolves")===!1&&(D.hasOwnProp(t,"validateStatus")?n.validateStatus=i(void 0,t.validateStatus):delete n.validateStatus),n}const ib=["content-type","content-length"];function rb(t,e,n){if(n!=="content-only"){t.set(e);return}Object.entries(e||{}).forEach(([i,r])=>{ib.includes(i.toLowerCase())&&t.set(i,r)})}const sb=t=>encodeURIComponent(t).replace(/%([0-9A-F]{2})/gi,(e,n)=>String.fromCharCode(parseInt(n,16)));function U_(t){const e=Zr({},t),n=p=>D.hasOwnProp(e,p)?e[p]:void 0,i=n("data");let r=n("withXSRFToken");const s=n("xsrfHeaderName"),a=n("xsrfCookieName");let o=n("headers");const l=n("auth"),u=n("baseURL"),h=n("allowAbsoluteUrls"),f=n("url");if(e.headers=o=Kt.from(o),e.url=T_(I_(u,f,h,e),n("params"),n("paramsSerializer")),l){const p=D.getSafeProp(l,"username")||"",x=D.getSafeProp(l,"password")||"";try{o.set("Authorization","Basic "+btoa(p+":"+(x?sb(x):"")))}catch(_){throw me.from(_,me.ERR_BAD_OPTION_VALUE,t)}}if(D.isFormData(i)){const p=D.getSafeProp(i,"getHeaders");Ot.hasStandardBrowserEnv||Ot.hasStandardBrowserWebWorkerEnv||D.isReactNative(i)?o.setContentType(void 0):D.isFunction(p)&&rb(o,p.call(i),n("formDataHeaderPolicy"))}if(Ot.hasStandardBrowserEnv&&(D.isFunction(r)&&(r=r(e)),r===!0||r==null&&Yw(e.url))){const x=s&&a&&Kw.read(a);x&&o.set(s,x)}return e}const ab=typeof XMLHttpRequest<"u",ob=ab&&function(t){return new Promise(function(n,i){const r=U_(t);let s=r.data;const a=Kt.from(r.headers).normalize();let{responseType:o,onUploadProgress:l,onDownloadProgress:u}=r,h,f,p,x,_,y;function m(){x&&x(),_&&_(),r.cancelToken&&r.cancelToken.unsubscribe(h),r.signal&&r.signal.removeEventListener("abort",h)}let d=new XMLHttpRequest;d.open(r.method.toUpperCase(),r.url,!0),d.timeout=r.timeout;function g(S){if(!d)return;if(d.status===0&&($u(D_(r.url))||$u(Ot.origin))!=="file"&&!(d.responseURL&&d.responseURL.startsWith("file:"))){i(new me("Request aborted",me.ECONNABORTED,t,d)),m(),d=null;return}try{S?y&&y(S):_&&_()}catch(P){setTimeout(()=>{throw P})}if(!d)return;const R=Kt.from("getAllResponseHeaders"in d&&d.getAllResponseHeaders()),T={data:!o||o==="text"||o==="json"?d.responseText:d.response,status:d.status,statusText:d.statusText,headers:R,config:t,request:d};L_(function(M){n(M),m()},function(M){i(M),m()},T),d=null}"onloadend"in d?d.onloadend=g:d.onreadystatechange=function(){!d||d.readyState!==4||d.status===0&&!(d.responseURL&&d.responseURL.startsWith("file:"))||setTimeout(g)},d.onabort=function(){d&&(i(new me("Request aborted",me.ECONNABORTED,t,d)),m(),d=null)},d.onerror=function(R){const w=R&&R.message?R.message:"Network Error",T=new me(w,me.ERR_NETWORK,t,d);T.event=R||null,i(T),m(),d=null},d.ontimeout=function(){let R=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const w=r.transitional||hp;r.timeoutErrorMessage&&(R=r.timeoutErrorMessage),i(new me(R,w.clarifyTimeoutError?me.ETIMEDOUT:me.ECONNABORTED,t,d)),m(),d=null},s===void 0&&a.setContentType(null),"setRequestHeader"in d&&D.forEach(S_(a),function(R,w){d.setRequestHeader(w,R)}),D.isUndefined(r.withCredentials)||(d.withCredentials=!!r.withCredentials),o&&o!=="json"&&(d.responseType=r.responseType),u&&([p,_,y]=Ac(u,!0),d.addEventListener("progress",p)),l&&d.upload&&([f,x]=Ac(l),d.upload.addEventListener("progress",f),d.upload.addEventListener("loadend",x)),(r.cancelToken||r.signal)&&(h=S=>{d&&(i(!S||S.type?new Lo(null,t,d):S),d.abort(),m(),d=null)},r.cancelToken&&r.cancelToken.subscribe(h),r.signal&&(r.signal.aborted?h():r.signal.addEventListener("abort",h)));const v=$u(r.url);if(v&&!Ot.protocols.includes(v)){i(new me("Unsupported protocol "+v+":",me.ERR_BAD_REQUEST,t)),m();return}d.send(s||null)})},lb=(t,e)=>{if(t=t?t.filter(Boolean):[],!e&&!t.length)return;const n=new AbortController;let i=!1;const r=function(l){if(!i){i=!0,a();const u=l instanceof Error?l:this.reason;n.abort(u instanceof me?u:new Lo(u instanceof Error?u.message:u))}};let s=e&&setTimeout(()=>{s=null,r(new me(`timeout of ${e}ms exceeded`,me.ETIMEDOUT))},e);const a=()=>{t&&(s&&clearTimeout(s),s=null,t.forEach(l=>{l.unsubscribe?l.unsubscribe(r):l.removeEventListener("abort",r)}),t=null)};t.forEach(l=>{if(!i){if(l.aborted){r.call(l);return}l.addEventListener("abort",r,{once:!0})}});const{signal:o}=n;return o.unsubscribe=()=>D.asap(a),o},cb=function*(t,e){let n=t.byteLength;if(n<e){yield t;return}let i=0,r;for(;i<n;)r=i+e,yield t.slice(i,r),i=r},ub=async function*(t,e){for await(const n of db(t))yield*cb(n,e)},db=async function*(t){if(t[Symbol.asyncIterator]){yield*t;return}const e=t.getReader();try{for(;;){const{done:n,value:i}=await e.read();if(n)break;yield i}}finally{await e.cancel()}},xg=(t,e,n,i)=>{const r=ub(t,e);let s=0,a,o=l=>{a||(a=!0,i&&i(l))};return new ReadableStream({async pull(l){try{const{done:u,value:h}=await r.next();if(u){o(),l.close();return}let f=h.byteLength;if(n){let p=s+=f;n(p)}l.enqueue(new Uint8Array(h))}catch(u){throw o(u),u}},cancel(l){return o(l),r.return()}},{highWaterMark:2})},vg=t=>t>=48&&t<=57||t>=65&&t<=70||t>=97&&t<=102,O_=(t,e,n)=>e+2<n&&vg(t.charCodeAt(e+1))&&vg(t.charCodeAt(e+2)),_g=t=>t<=57?t-48:(t&223)-55,hb=t=>t>=65&&t<=90||t>=97&&t<=122||t>=48&&t<=57||t===43||t===47||t===45||t===95,fb=t=>t===9||t===10||t===12||t===13||t===32,pb=t=>{const e=Math.floor(t/4),n=t%4;return e*3+(n===2?1:n===3?2:0)},mb=t=>{const e=t.length;let n=0;return e>0&&t.charCodeAt(e-1)===61&&(n++,e>1&&t.charCodeAt(e-2)===61&&n++),Math.floor((e-n)*3/4)},gb=t=>{const e=t.length;let n=0,i=0,r=!1;for(let s=0;s<e;s++){let a=t.charCodeAt(s);if(a===37&&O_(t,s,e)&&(a=_g(t.charCodeAt(s+1))*16+_g(t.charCodeAt(s+2)),s+=2),!fb(a)){if(a===61){i++;continue}if(!hb(a)||i>0){r=!0;continue}n++}}return r||i>2||i>0&&(n+i)%4!==0||n%4===1?mb(t):pb(n)},xb=(t,e)=>{if(!t||typeof t!="string"||!t.startsWith("data:"))return 0;const n=t.indexOf(",");if(n<0)return 0;const i=t.slice(5,n),r=t.slice(n+1);if(/;base64/i.test(i))return e(r);let a=0;for(let o=0,l=r.length;o<l;o++){const u=r.charCodeAt(o);if(u===37&&O_(r,o,l))a+=1,o+=2;else if(u<128)a+=1;else if(u<2048)a+=2;else if(u>=55296&&u<=56319&&o+1<l){const h=r.charCodeAt(o+1);h>=56320&&h<=57343?(a+=4,o++):a+=3}else a+=3}return a};function vb(t){const e=typeof t=="string"?t.indexOf("#"):-1;return xb(e===-1?t:t.slice(0,e),gb)}const pp="1.20.0",yg=64*1024,_b={cache:"default",redirect:"follow",referrer:"about:client",referrerPolicy:"",mode:"cors",integrity:"",keepalive:!1,priority:"auto",window:null},{isFunction:nl}=D,yb=t=>encodeURIComponent(t).replace(/%([0-9A-F]{2})/gi,(e,n)=>String.fromCharCode(parseInt(n,16))),Sg=t=>{if(!D.isString(t))return t;try{return decodeURIComponent(t)}catch{return t}},Eg=(t,...e)=>{try{return!!t(...e)}catch{return!1}},Sb=t=>{const e=t.indexOf("://");let n=t;return e!==-1&&(n=n.slice(e+3)),n.includes("@")||n.includes(":")},Eb=t=>{const e=D.global!==void 0&&D.global!==null?D.global:globalThis,{ReadableStream:n,TextEncoder:i}=e;t=D.merge.call({skipUndefined:!0},{Request:e.Request,Response:e.Response},t);const{fetch:r,Request:s,Response:a}=t,o=r?nl(r):typeof fetch=="function",l=nl(s),u=nl(a);if(!o)return!1;const h=o&&nl(n),f=o&&(typeof i=="function"?(d=>g=>d.encode(g))(new i):async d=>new Uint8Array(await new s(d).arrayBuffer())),p=l&&h&&Eg(()=>{let d=!1;const g=new s(Ot.origin,{body:new n,method:"POST",get duplex(){return d=!0,"half"}}),v=g.headers.has("Content-Type");return g.body!=null&&g.body.cancel(),d&&!v}),x=u&&h&&Eg(()=>D.isReadableStream(new a("").body)),_={stream:x&&(d=>d.body)};o&&["text","arrayBuffer","blob","formData","stream"].forEach(d=>{!_[d]&&(_[d]=(g,v)=>{let S=g&&g[d];if(S)return S.call(g);throw new me(`Response type '${d}' is not supported`,me.ERR_NOT_SUPPORT,v)})});const y=async d=>{if(d==null)return 0;if(D.isBlob(d))return d.size;if(D.isSpecCompliantForm(d))return(await new s(Ot.origin,{method:"POST",body:d}).arrayBuffer()).byteLength;if(D.isArrayBufferView(d)||D.isArrayBuffer(d))return d.byteLength;if(D.isURLSearchParams(d)&&(d=d+""),D.isString(d))return(await f(d)).byteLength},m=async(d,g)=>{const v=D.toFiniteNumber(d.getContentLength());return v??y(g)};return async d=>{let{url:g,method:v,data:S,signal:R,cancelToken:w,timeout:T,onDownloadProgress:P,onUploadProgress:M,responseType:E,headers:C,withCredentials:H="same-origin",fetchOptions:B,maxContentLength:X,maxBodyLength:K,maxRedirects:q}=U_(d);const Y=D.isNumber(X)&&X>-1,I=D.isNumber(K)&&K>-1,Z=ie=>D.hasOwnProp(d,ie)?d[ie]:void 0;let J=r||fetch;E=E?(E+"").toLowerCase():"text";let ae=lb([R,w&&w.toAbortSignal()],T),fe=null;const De=ae&&ae.unsubscribe&&(()=>{ae.unsubscribe()});let $,re=null;const pe=()=>new me("Request body larger than maxBodyLength limit",me.ERR_BAD_REQUEST,d,fe);try{let ie;const k=Z("auth");if(k){const le=D.getSafeProp(k,"username")||"",Te=D.getSafeProp(k,"password")||"";ie={username:le,password:Te}}if(Sb(g)){const le=new URL(g,Ot.origin);if(!ie&&(le.username||le.password)){const Te=Sg(le.username),N=Sg(le.password);ie={username:Te,password:N}}(le.username||le.password)&&(le.username="",le.password="",g=le.href)}if(ie&&(C.delete("authorization"),C.set("Authorization","Basic "+btoa(yb((ie.username||"")+":"+(ie.password||""))))),Y&&typeof g=="string"&&g.startsWith("data:")&&vb(g)>X)throw new me("maxContentLength size of "+X+" exceeded",me.ERR_BAD_RESPONSE,d,fe);if(I&&v!=="get"&&v!=="head"){const le=await y(S);if(typeof le=="number"&&isFinite(le)&&($=le,le>K))throw pe()}const ge=I&&(D.isReadableStream(S)||D.isStream(S)),Pe=(le,Te,N)=>xg(le,yg,b=>{if(I&&b>K)throw re=pe();Te&&Te(b)},N);if(p&&v!=="get"&&v!=="head"&&(M||ge)){if($=$??await m(C,S),$!==0||ge){let le=new s(g,{method:"POST",body:S,duplex:"half"}),Te;if(D.isFormData(S)&&(Te=le.headers.get("content-type"))&&C.setContentType(Te),le.body){const[N,b]=M&&fg($,Ac(pg(M)))||[];S=Pe(le.body,N,b)}}}else if(ge&&!l&&h&&v!=="get"&&v!=="head")S=Pe(S);else if(ge&&l&&!p&&v!=="get"&&v!=="head")throw new me("Stream request bodies are not supported by the current fetch implementation",me.ERR_NOT_SUPPORT,d,fe);D.isString(H)||(H=H?"include":"omit");const at=l&&"credentials"in s.prototype;if(D.isFormData(S)){const le=C.getContentType();le&&/^multipart\/form-data/i.test(le)&&!/boundary=/i.test(le)&&C.delete("content-type")}C.set("User-Agent","axios/"+pp,!1);const L=B==null?B:Object.assign(Object.create(null),B);L&&(delete L.body,delete L.headers,delete L.method,delete L.signal,delete L.duplex,delete L.credentials);const Xe=Object.assign(Object.create(null),L,{signal:ae,method:v.toUpperCase(),headers:S_(C.normalize()),body:S,duplex:"half",credentials:at?H:void 0});l&&(D.forEach(_b,(le,Te)=>{Xe[Te]===void 0&&(Xe[Te]=le)}),Xe.signal===void 0&&(Xe.signal=null),Xe.body===void 0&&(Xe.body=null)),q===0&&(Xe.redirect="manual",L&&(L.redirect="manual")),fe=l&&new s(g,Xe);let Ve=await(l?J(fe,L):J(g,Xe));const Ze=Kt.from(Ve.headers);if(Y){const le=D.toFiniteNumber(Ze.getContentLength());if(le!=null&&le>X)throw new me("maxContentLength size of "+X+" exceeded",me.ERR_BAD_RESPONSE,d,fe)}const Ae=x&&(E==="stream"||E==="response");if(x&&Ve.body&&(P||Y||Ae&&De)){const le={};["status","statusText","headers"].forEach(ne=>{le[ne]=Ve[ne]});const Te=D.toFiniteNumber(Ze.getContentLength()),[N,b]=P&&fg(Te,Ac(pg(P),!0))||[];let W=0;const ee=ne=>{if(Y&&(W=ne,W>X))throw new me("maxContentLength size of "+X+" exceeded",me.ERR_BAD_RESPONSE,d,fe);N&&N(ne)};Ve=new a(xg(Ve.body,yg,ee,()=>{b&&b(),De&&De()}),le)}E=E||"text";let Je=await _[D.findKey(_,E)||"text"](Ve,d);if(Y&&!x&&!Ae){let le;if(Je!=null&&(typeof Je.byteLength=="number"?le=Je.byteLength:typeof Je.size=="number"?le=Je.size:typeof Je=="string"&&(le=typeof i=="function"?new i().encode(Je).byteLength:Je.length)),typeof le=="number"&&le>X)throw new me("maxContentLength size of "+X+" exceeded",me.ERR_BAD_RESPONSE,d,fe)}return!Ae&&De&&De(),await new Promise((le,Te)=>{L_(le,Te,{data:Je,headers:Kt.from(Ve.headers),status:Ve.status,statusText:Ve.statusText,config:d,request:fe})})}catch(ie){if(De&&De(),ae&&ae.aborted&&ae.reason instanceof me){const k=ae.reason;throw k.config=d,fe&&(k.request=fe),ie!==k&&Object.defineProperty(k,"cause",{__proto__:null,value:ie,writable:!0,enumerable:!1,configurable:!0}),k}if(re)throw fe&&!re.request&&(re.request=fe),re;if(ie instanceof me)throw fe&&!ie.request&&(ie.request=fe),ie;if(ie&&ie.name==="TypeError"&&/Load failed|fetch/i.test(ie.message)){const k=new me("Network Error",me.ERR_NETWORK,d,fe,ie&&ie.response);throw Object.defineProperty(k,"cause",{__proto__:null,value:ie.cause||ie,writable:!0,enumerable:!1,configurable:!0}),k}throw me.from(ie,ie&&ie.code,d,fe,ie&&ie.response)}}},Mb=new Map,F_=t=>{let e=t&&t.env||{};const{fetch:n,Request:i,Response:r}=e,s=[i,r,n];let a=s.length,o=a,l,u,h=Mb;for(;o--;)l=s[o],u=h.get(l),u===void 0&&h.set(l,u=o?new Map:Eb(e)),h=u;return u};F_();const mp={http:Pw,xhr:ob,fetch:{get:F_}};D.forEach(mp,(t,e)=>{if(t){try{Object.defineProperty(t,"name",{__proto__:null,value:e})}catch{}Object.defineProperty(t,"adapterName",{__proto__:null,value:e})}});const Mg=t=>`- ${t}`,wb=t=>D.isFunction(t)||t===null||t===!1;function bb(t,e){t=D.isArray(t)?t:[t];const{length:n}=t;let i,r;const s={};for(let a=0;a<n;a++){i=t[a];let o;if(r=i,!wb(i)&&(r=mp[(o=String(i)).toLowerCase()],r===void 0))throw new me(`Unknown adapter '${o}'`);if(r&&(D.isFunction(r)||(r=r.get(e))))break;s[o||"#"+a]=r}if(!r){const a=Object.entries(s).map(([l,u])=>`adapter ${l} `+(u===!1?"is not supported by the environment":"is not available in the build"));let o=n?a.length>1?`since :
`+a.map(Mg).join(`
`):" "+Mg(a[0]):"as no adapter specified";throw new me("There is no suitable adapter to dispatch the request "+o,me.ERR_NOT_SUPPORT)}return r}const k_={getAdapter:bb,adapters:mp};function Yu(t){if(t.cancelToken&&t.cancelToken.throwIfRequested(),t.signal&&t.signal.aborted)throw new Lo(null,t)}function Ku(t){const e=D.toSafeFlatObject(t);return Yu(e),e.headers=Kt.from(D.getSafeProp(e,"headers")),e.data=qu.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),k_.getAdapter(e.adapter||No.adapter,e)(e).then(function(r){Yu(e),e.response=r;try{r.data=qu.call(e,e.transformResponse,r)}finally{delete e.response}return r.headers=Kt.from(r.headers),r},function(r){if(!N_(r)&&(Yu(e),r&&r.response)){e.response=r.response;try{r.response.data=qu.call(e,e.transformResponse,r.response)}finally{delete e.response}r.response.headers=Kt.from(r.response.headers)}return Promise.reject(r)})}const su={};["object","boolean","number","function","string","symbol"].forEach((t,e)=>{su[t]=function(i){return typeof i===t||"a"+(e<1?"n ":" ")+t}});const wg={};su.transitional=function(e,n,i){function r(s,a){return"[Axios v"+pp+"] Transitional option '"+s+"'"+a+(i?". "+i:"")}return(s,a,o)=>{if(e===!1)throw new me(r(a," has been removed"+(n?" in "+n:"")),me.ERR_DEPRECATED);return n&&!wg[a]&&(wg[a]=!0,console.warn(r(a," has been deprecated since v"+n+" and will be removed in the near future"))),e?e(s,a,o):!0}};su.spelling=function(e){return(n,i)=>(console.warn(`${i} is likely a misspelling of ${e}`),!0)};function Tb(t,e,n){if(typeof t!="object"||t===null)throw new me("options must be an object",me.ERR_BAD_OPTION_VALUE);const i=Object.keys(t);let r=i.length;for(;r-- >0;){const s=i[r],a=Object.prototype.hasOwnProperty.call(e,s)?e[s]:void 0;if(a){const o=t[s],l=o===void 0||a(o,s,t);if(l!==!0)throw new me("option "+s+" must be "+l,me.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new me("Unknown option "+s,me.ERR_BAD_OPTION)}}const Wl={assertOptions:Tb,validators:su},Xt=Wl.validators;let Hr=class{constructor(e){this.defaults=e||{},this.interceptors={request:new dg,response:new dg}}async request(e,n){try{return await this._request(e,n)}catch(i){if(i instanceof Error)try{let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=r.stack;let a="";if(typeof s=="string"){const o=s.indexOf(`
`);a=o===-1?"":s.slice(o+1)}if(!i.stack)i.stack=a;else if(a){const o=a.indexOf(`
`),l=o===-1?-1:a.indexOf(`
`,o+1),u=l===-1?"":a.slice(l+1);String(i.stack).endsWith(u)||(i.stack+=`
`+a)}}catch{}throw i}}_request(e,n){typeof e=="string"?(n=n||{},n.url=e):n=e||{},n=Zr(this.defaults,n);const{transitional:i,paramsSerializer:r,headers:s}=n;i!==void 0&&Wl.assertOptions(i,{silentJSONParsing:Xt.transitional(Xt.boolean),forcedJSONParsing:Xt.transitional(Xt.boolean),clarifyTimeoutError:Xt.transitional(Xt.boolean),legacyInterceptorReqResOrdering:Xt.transitional(Xt.boolean),advertiseZstdAcceptEncoding:Xt.transitional(Xt.boolean),validateStatusUndefinedResolves:Xt.transitional(Xt.boolean)},!1),r!=null&&(D.isFunction(r)?n.paramsSerializer={serialize:r}:Wl.assertOptions(r,{encode:Xt.function,serialize:Xt.function},!0)),n.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?n.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:n.allowAbsoluteUrls=!0),Wl.assertOptions(n,{baseUrl:Xt.spelling("baseURL"),withXsrfToken:Xt.spelling("withXSRFToken")},!0),n.method=(D.getSafeProp(n,"method")||D.getSafeProp(this.defaults,"method")||"get").toLowerCase();let a=s&&D.merge(s.common,s[n.method]);s&&D.forEach(P_.concat("common"),_=>{delete s[_]}),n.headers=Kt.concat(a,s);const o=[];let l=!0;this.interceptors.request.forEach(function(y){if(typeof y.runWhen=="function"&&y.runWhen(n)===!1)return;l=l&&y.synchronous;const m=n.transitional||hp;m&&m.legacyInterceptorReqResOrdering?o.unshift(y.fulfilled,y.rejected):o.push(y.fulfilled,y.rejected)});const u=[];this.interceptors.response.forEach(function(y){u.push(y.fulfilled,y.rejected)});let h,f=0,p;if(!l){const _=[Ku.bind(this),void 0];for(_.unshift(...o),_.push(...u),p=_.length,h=Promise.resolve(n);f<p;)h=h.then(_[f++],_[f++]);return h}p=o.length;let x=n;for(;f<p;){const _=o[f++],y=o[f++];try{x=_?_(x):x}catch(m){if(!y){h=Promise.reject(m);break}try{const d=y.call(this,m);D.isThenable(d)&&(h=Promise.resolve(d).then(()=>Ku.call(this,x)))}catch(d){h=Promise.reject(d)}break}}if(!h)try{h=Ku.call(this,x)}catch(_){h=Promise.reject(_)}for(f=0,p=u.length;f<p;)h=h.then(u[f++],u[f++]);return h}getUri(e){e=Zr(this.defaults,e);const n=I_(e.baseURL,e.url,e.allowAbsoluteUrls,e);return T_(n,e.params,e.paramsSerializer)}};D.forEach(["delete","get","head","options"],function(e){Hr.prototype[e]=function(n,i){return this.request(Zr(i||{},{method:e,url:n,data:i&&D.hasOwnProp(i,"data")?i.data:void 0}))}});D.forEach(["post","put","patch","query"],function(e){function n(i){return function(s,a,o){return this.request(Zr(o||{},{method:e,headers:i?{"Content-Type":"multipart/form-data"}:{},url:s,data:a}))}}Hr.prototype[e]=n(),e!=="query"&&(Hr.prototype[e+"Form"]=n(!0))});let Ab=class B_{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(s){n=s});const i=this;this.promise.then(r=>{if(!i._listeners)return;let s=i._listeners.length;for(;s-- >0;)i._listeners[s](r);i._listeners=null}),this.promise.then=r=>{let s;const a=new Promise(o=>{i.subscribe(o),s=o}).then(r);return a.cancel=function(){i.unsubscribe(s)},a},e(function(s,a,o){i.reason||(i.reason=new Lo(s,a,o),n(i.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const n=this._listeners.indexOf(e);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const e=new AbortController,n=i=>{e.abort(i)};return this.subscribe(n),e.signal.unsubscribe=()=>this.unsubscribe(n),e.signal}static source(){let e;return{token:new B_(function(r){e=r}),cancel:e}}};function Rb(t){return function(n){return t.apply(null,n)}}function Cb(t){return D.isObject(t)&&t.isAxiosError===!0}const Xl={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Xl).forEach(([t,e])=>{Xl[e]===void 0&&(Xl[e]=t)});function j_(t){const e=new Hr(t),n=u_(Hr.prototype.request,e);return D.extend(n,Hr.prototype,e,{allOwnKeys:!0}),D.extend(n,e,null,{allOwnKeys:!0}),n.create=function(r){return j_(Zr(t,r))},n}const Mt=j_(No);Mt.Axios=Hr;Mt.CanceledError=Lo;Mt.CancelToken=Ab;Mt.isCancel=N_;Mt.VERSION=pp;Mt.toFormData=ru;Mt.AxiosError=me;Mt.Cancel=Mt.CanceledError;Mt.all=function(e){return Promise.all(e)};Mt.spread=Rb;Mt.isAxiosError=Cb;Mt.mergeConfig=Zr;Mt.AxiosHeaders=Kt;Mt.formToJSON=t=>C_(D.isHTMLForm(t)?new FormData(t):t);Mt.getAdapter=k_.getAdapter;Mt.HttpStatusCode=Xl;Mt.default=Mt;const{Axios:oL,AxiosError:lL,CanceledError:cL,isCancel:uL,CancelToken:dL,VERSION:hL,all:fL,Cancel:pL,isAxiosError:mL,spread:gL,toFormData:xL,AxiosHeaders:vL,HttpStatusCode:_L,formToJSON:yL,getAdapter:SL,mergeConfig:EL,create:ML}=Mt,ft=Mt.create({baseURL:"/api",withCredentials:!0});ft.interceptors.request.use(t=>{const e=localStorage.getItem("medai_token");return e&&t.headers&&(t.headers.Authorization=`Bearer ${e}`),t});ft.interceptors.response.use(t=>t,t=>{var e;return((e=t.response)==null?void 0:e.status)===401&&!window.location.pathname.startsWith("/login")&&(localStorage.removeItem("medai_token"),localStorage.removeItem("medai_user"),window.location.href="/login"),Promise.reject(t)});const Ph={async login(t,e){const n=await ft.post("/auth/login",{username:t,password:e});return n.data.token&&(localStorage.setItem("medai_token",n.data.token),localStorage.setItem("medai_user",JSON.stringify(n.data.user))),n.data},async me(){return(await ft.get("/auth/me")).data.user},async logout(){try{await ft.post("/auth/logout")}finally{localStorage.removeItem("medai_token"),localStorage.removeItem("medai_user")}}},Zt={async getDashboard(){return(await ft.get("/dashboard")).data},async getPatients(t=""){return(await ft.get("/patients",{params:{q:t,limit:200}})).data.items},async getPatient(t){return(await ft.get(`/patients/${t}`)).data},async createPatient(t){return(await ft.post("/patients",t)).data},async getExaminations(t="",e="",n={}){return(await ft.get("/examinations",{params:{kind:t,status:e,...n}})).data.items},async getExamination(t){return(await ft.get(`/examinations/${t}`)).data},async uploadExamination(t){return(await ft.post("/examinations",t,{headers:{"Content-Type":"multipart/form-data"}})).data},async runExamination(t,e=!0,n=""){return(await ft.post(`/examinations/${t}/run`,{run_model:e,target_class:n})).data},async createReport(t){return(await ft.post(`/examinations/${t}/reports`)).data},async getReports(){return(await ft.get("/reports")).data},async getModels(){return(await ft.get("/models")).data},async verifyModel(t){return(await ft.post(`/models/${t}/verify`)).data},async getAuditLogs(){return(await ft.get("/audit")).data.items},async getSettings(){return(await ft.get("/settings")).data},async updateSettings(t){return(await ft.put("/settings",t)).data}};/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),z_=(...t)=>t.filter((e,n,i)=>!!e&&i.indexOf(e)===n).join(" ");/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=O.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...o},l)=>O.createElement("svg",{ref:l,...Nb,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:z_("lucide",r),...o},[...a.map(([u,h])=>O.createElement(u,h)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=(t,e)=>{const n=O.forwardRef(({className:i,...r},s)=>O.createElement(Lb,{ref:s,iconNode:e,className:z_(`lucide-${Pb(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Le("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=Le("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=Le("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const au=Le("Bone",[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z",key:"w610uw"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=Le("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pa=Le("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=Le("Building",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["path",{d:"M9 22v-4h6v4",key:"r93iot"}],["path",{d:"M8 6h.01",key:"1dz90k"}],["path",{d:"M16 6h.01",key:"1x0f13"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M8 14h.01",key:"6423bh"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rc=Le("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=Le("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=Le("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=Le("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=Le("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vr=Le("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=Le("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=Le("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=Le("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=Le("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=Le("FileCheck",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m9 15 2 2 4-4",key:"1grp1n"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=Le("FileDown",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=Le("FileUp",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=Le("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=Le("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ql=Le("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=Le("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Le("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=Le("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=Le("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=Le("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Le("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=Le("Move",[["polyline",{points:"5 9 2 12 5 15",key:"1r5uj5"}],["polyline",{points:"9 5 12 2 15 5",key:"5v383o"}],["polyline",{points:"15 19 12 22 9 19",key:"g7qi8m"}],["polyline",{points:"19 9 22 12 19 15",key:"tpp73q"}],["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=Le("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=Le("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=Le("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=Le("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Le("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=Le("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ou=Le("ScanLine",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=Le("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=Le("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=Le("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Le("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=Le("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=Le("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=Le("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=Le("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eT=Le("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Le("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tT=Le("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Le("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.439.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Le("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),nT=({user:t,onLogout:e})=>{const[n,i]=O.useState(null);return O.useEffect(()=>{const r=s=>i(s.detail);return window.addEventListener("medai-study",r),()=>window.removeEventListener("medai-study",r)},[]),c.jsxs("header",{className:"app-header",children:[c.jsxs("div",{className:"brand",children:[c.jsx("div",{className:"brand-icon",children:c.jsx(pa,{size:23})}),c.jsxs("div",{children:[c.jsxs("strong",{children:["MedAI",c.jsx("span",{children:"WORKSTATION"})]}),c.jsx("small",{children:"Medical imaging & analysis"})]})]}),c.jsx("div",{className:"header-context",children:n?c.jsxs(c.Fragment,{children:[c.jsx(Qb,{size:19}),c.jsxs("div",{children:[c.jsx("small",{children:"Patient"}),c.jsx("strong",{children:n.patient_name})]}),c.jsxs("div",{children:[c.jsx("small",{children:"Patient ID"}),c.jsx("strong",{children:n.patient_code})]}),c.jsxs("div",{children:[c.jsx("small",{children:"Study uploaded"}),c.jsx("strong",{children:new Date(n.created_at).toLocaleDateString()})]})]}):c.jsxs(c.Fragment,{children:[c.jsx("span",{className:"status-dot"}),c.jsx("span",{children:"Local research workspace"}),c.jsx("span",{className:"header-divider"}),c.jsx("span",{className:"muted",children:"3 imaging modules"})]})}),c.jsxs("div",{className:"account",children:[c.jsx("div",{className:"avatar",children:t==null?void 0:t.display_name.slice(0,1)}),c.jsxs("div",{children:[c.jsx("strong",{children:t==null?void 0:t.display_name}),c.jsx("small",{children:(t==null?void 0:t.role)==="ADMIN"?"Administrator":"Clinician"})]}),c.jsx("button",{className:"icon-btn",title:"Sign out",onClick:e,children:c.jsx(Vb,{size:16})})]})]})},iT=()=>{const t=({isActive:e})=>`flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${e?"bg-blue-600/20 text-cyan-400 border-l-2 border-cyan-400 font-semibold":"text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"}`;return c.jsxs("aside",{className:"w-52 shrink-0 bg-[#0D1726] border-r border-[#1E293B] flex flex-col justify-between select-none",children:[c.jsxs("div",{className:"p-3 space-y-6",children:[c.jsx("div",{children:c.jsxs(si,{to:"/",end:!0,className:t,children:[c.jsx(zb,{className:"w-4 h-4 text-slate-400"}),c.jsx("span",{children:"Dashboard"})]})}),c.jsxs("div",{className:"space-y-1",children:[c.jsx("div",{className:"px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider",children:"AI Imaging Modules"}),c.jsxs(si,{to:"/chest-xray",className:t,children:[c.jsx(ou,{className:"w-4 h-4 text-cyan-400"}),c.jsx("span",{children:"Chest X-Ray"})]}),c.jsxs(si,{to:"/fracture",className:t,children:[c.jsx(au,{className:"w-4 h-4 text-blue-400"}),c.jsx("span",{children:"X-Ray Fracture"})]}),c.jsxs(si,{to:"/brain-mri",className:t,children:[c.jsx(pa,{className:"w-4 h-4 text-indigo-400"}),c.jsx("span",{children:"Brain MRI"})]})]}),c.jsxs("div",{className:"space-y-1",children:[c.jsx("div",{className:"px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider",children:"Clinical Data"}),c.jsxs(si,{to:"/patients",className:t,children:[c.jsx(K_,{className:"w-4 h-4"}),c.jsx("span",{children:"Patient Records"})]}),c.jsxs(si,{to:"/studies",className:t,children:[c.jsx(gp,{className:"w-4 h-4"}),c.jsx("span",{children:"Studies"})]}),c.jsxs(si,{to:"/reports",className:t,children:[c.jsx(Bb,{className:"w-4 h-4"}),c.jsx("span",{children:"Reports"})]})]}),c.jsxs("div",{className:"space-y-1",children:[c.jsx("div",{className:"px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider",children:"System & Security"}),c.jsxs(si,{to:"/models",className:t,children:[c.jsx(Vr,{className:"w-4 h-4"}),c.jsx("span",{children:"Model Status"})]}),c.jsxs(si,{to:"/audit",className:t,children:[c.jsx(Zb,{className:"w-4 h-4"}),c.jsx("span",{children:"Audit Log"})]}),c.jsxs(si,{to:"/settings",className:t,children:[c.jsx(Kb,{className:"w-4 h-4"}),c.jsx("span",{children:"Settings"})]})]})]}),c.jsxs("div",{className:"p-3 border-t border-[#1E293B] bg-[#0A111E]",children:[c.jsxs("div",{className:"flex items-center space-x-2 px-2 py-1.5 rounded bg-slate-900/80 border border-slate-800",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400"}),c.jsx("div",{className:"text-[11px] font-medium text-slate-300",children:"Local workstation"}),c.jsx("span",{className:"text-[9px] text-slate-400 ml-auto font-mono",children:"v1.0.0"})]}),c.jsx("div",{className:"mt-2 text-[9px] text-center text-slate-400 font-medium",children:"Research & Academic Workstation"})]})]})},rT=({compact:t=!1})=>t?c.jsxs("div",{className:"flex items-center space-x-2 p-2.5 rounded-lg bg-amber-950/30 border border-amber-800/50 text-amber-300 text-[11px] leading-tight",children:[c.jsx(Rg,{className:"w-4 h-4 text-amber-400 shrink-0"}),c.jsx("span",{children:"This is an AI-assisted analysis and should not be used as a substitute for professional medical evaluation."})]}):c.jsxs("div",{className:"p-3.5 rounded-lg bg-amber-950/20 border border-amber-800/40 text-amber-200/90 text-xs flex items-start space-x-3",children:[c.jsx(Rg,{className:"w-5 h-5 text-amber-400 shrink-0 mt-0.5"}),c.jsxs("div",{className:"space-y-1",children:[c.jsx("div",{className:"font-semibold text-amber-300 uppercase tracking-wider text-[10px]",children:"Academic & Research Demonstration Only"}),c.jsx("p",{className:"leading-relaxed text-slate-300 text-[11px]",children:"MedAI is an academic research software platform. AI outputs are model-generated and may contain false positives or negatives. Results are not a substitute for evaluation by a qualified medical professional and must not be used as an autonomous clinical diagnosis or treatment decision."})]})]}),sT=()=>{var l,u,h,f,p,x,_,y,m;const t=yr(),[e,n]=O.useState(null),[i,r]=O.useState(null),[s,a]=O.useState(!0);O.useEffect(()=>{o()},[]);const o=async()=>{a(!0);try{const[d,g]=await Promise.all([Zt.getDashboard(),Zt.getModels()]);n(d),r(g)}catch(d){console.error(d)}finally{a(!1)}};return c.jsxs("div",{className:"flex-1 p-8 space-y-8 bg-[#070B14] overflow-y-auto",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-2xl font-bold text-white tracking-tight",children:"Imaging Dashboard"}),c.jsx("p",{className:"text-sm text-slate-400 mt-1",children:"Local-first AI imaging workstation for fracture detection, pneumonia assessment, and MRI reconstruction."})]}),c.jsx("div",{className:"flex items-center space-x-3",children:c.jsxs("div",{className:"flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-400 text-xs font-semibold",children:[c.jsx(W_,{className:"w-4 h-4"}),c.jsx("span",{children:e?"Workstation connected":s?"Connecting…":"Connection unavailable"})]})})]}),c.jsx(rT,{compact:!0}),!!(e!=null&&e.demo_studies)&&c.jsxs("p",{className:"text-xs text-slate-400",children:[e.demo_studies," demonstration/test studies are kept separately. Enable “Include test / legacy demo” in Studies to review them."]}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-5",children:[c.jsxs("div",{className:"p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between text-slate-400",children:[c.jsx("span",{className:"text-xs font-semibold uppercase tracking-wider",children:"Registered Patients"}),c.jsx(K_,{className:"w-5 h-5 text-blue-400"})]}),c.jsx("div",{className:"text-3xl font-bold text-white font-mono",children:(e==null?void 0:e.patients)??0}),c.jsx("div",{className:"text-[11px] text-slate-400",children:"Active cohort records"})]}),c.jsxs("div",{className:"p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between text-slate-400",children:[c.jsx("span",{className:"text-xs font-semibold uppercase tracking-wider",children:"Total Studies"}),c.jsx(gp,{className:"w-5 h-5 text-cyan-400"})]}),c.jsx("div",{className:"text-3xl font-bold text-white font-mono",children:(e==null?void 0:e.total_studies)??0}),c.jsx("div",{className:"text-[11px] text-slate-400",children:"Uploaded clinical studies · test data excluded"})]}),c.jsxs("div",{className:"p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between text-slate-400",children:[c.jsx("span",{className:"text-xs font-semibold uppercase tracking-wider",children:"AI Inferences"}),c.jsx(H_,{className:"w-5 h-5 text-emerald-400"})]}),c.jsx("div",{className:"text-3xl font-bold text-white font-mono",children:(e==null?void 0:e.ai_completed)??0}),c.jsx("div",{className:"text-[11px] text-emerald-400 font-medium",children:"Verified inference jobs"})]}),c.jsxs("div",{className:"p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between text-slate-400",children:[c.jsx("span",{className:"text-xs font-semibold uppercase tracking-wider",children:"Studies Today"}),c.jsx(Ob,{className:"w-5 h-5 text-purple-400"})]}),c.jsx("div",{className:"text-3xl font-bold text-white font-mono",children:(e==null?void 0:e.today_studies)??0}),c.jsx("div",{className:"text-[11px] text-slate-400",children:"Session examination count"})]})]}),c.jsxs("div",{className:"space-y-3",children:[c.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Imaging Modality Workstations"}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-5",children:[c.jsxs("div",{onClick:()=>t("/chest-xray"),className:"group cursor-pointer p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-cyan-500/60 transition-all space-y-4 hover:shadow-xl hover:shadow-cyan-500/5",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("div",{className:"w-10 h-10 rounded-lg bg-cyan-950/80 border border-cyan-800 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform",children:c.jsx(ou,{className:"w-5 h-5"})}),c.jsxs("span",{className:"text-xs font-mono text-cyan-400 font-semibold",children:[((l=e==null?void 0:e.counts)==null?void 0:l.chest_xray)||0," Studies"]})]}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-bold text-white group-hover:text-cyan-400 transition-colors",children:"Chest X-Ray (Pneumonia)"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:"Single radiograph analysis, TorchXRayVision pathology scores, and true Grad-CAM activation heatmaps."})]}),c.jsxs("div",{className:"flex items-center text-xs text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform",children:[c.jsx("span",{children:"Open Workstation"}),c.jsx(Za,{className:"w-4 h-4 ml-1"})]})]}),c.jsxs("div",{onClick:()=>t("/fracture"),className:"group cursor-pointer p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-blue-500/60 transition-all space-y-4 hover:shadow-xl hover:shadow-blue-500/5",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("div",{className:"w-10 h-10 rounded-lg bg-blue-950/80 border border-blue-800 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform",children:c.jsx(au,{className:"w-5 h-5"})}),c.jsxs("span",{className:"text-xs font-mono text-blue-400 font-semibold",children:[((u=e==null?void 0:e.counts)==null?void 0:u.fracture)||0," Studies"]})]}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-bold text-white group-hover:text-blue-400 transition-colors",children:"X-Ray (Fracture Scanner)"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:"Single-image inspection and optional model localization with traceable detector outputs."})]}),c.jsxs("div",{className:"flex items-center text-xs text-blue-400 font-semibold group-hover:translate-x-1 transition-transform",children:[c.jsx("span",{children:"Open Workstation"}),c.jsx(Za,{className:"w-4 h-4 ml-1"})]})]}),c.jsxs("div",{onClick:()=>t("/brain-mri"),className:"group cursor-pointer p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-indigo-500/60 transition-all space-y-4 hover:shadow-xl hover:shadow-indigo-500/5",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("div",{className:"w-10 h-10 rounded-lg bg-indigo-950/80 border border-indigo-800 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform",children:c.jsx(pa,{className:"w-5 h-5"})}),c.jsxs("span",{className:"text-xs font-mono text-indigo-400 font-semibold",children:[((h=e==null?void 0:e.counts)==null?void 0:h.mri)||0," Studies"]})]}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-bold text-white group-hover:text-indigo-400 transition-colors",children:"Brain MRI"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:"Validated DICOM and NIfTI geometry, synchronized orthogonal views and interactive 3D reconstruction."})]}),c.jsxs("div",{className:"flex items-center text-xs text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform",children:[c.jsx("span",{children:"Open Workstation"}),c.jsx(Za,{className:"w-4 h-4 ml-1"})]})]})]})]}),c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[c.jsxs("div",{className:"lg:col-span-5 p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-4",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("h3",{className:"text-sm font-bold text-white tracking-wide",children:"System & Model Status"}),c.jsx("span",{className:"text-[10px] text-slate-400 uppercase font-mono",children:"Real Backend Checks"})]}),c.jsxs("div",{className:"space-y-3 text-xs",children:[c.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800",children:[c.jsxs("div",{className:"flex items-center space-x-2",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-emerald-400"}),c.jsx("span",{className:"text-slate-200 font-medium",children:"Backend API Service"})]}),c.jsx("span",{className:"text-emerald-400 font-semibold",children:e?"Connected":"Unavailable"})]}),c.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800",children:[c.jsxs("div",{className:"flex items-center space-x-2",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-emerald-400"}),c.jsx("span",{className:"text-slate-200 font-medium",children:"SQLite Database"})]}),c.jsx("span",{className:"text-emerald-400 font-semibold",children:e?"Connected":"Unavailable"})]}),c.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800",children:[c.jsxs("div",{className:"flex items-center space-x-2",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-emerald-400"}),c.jsx("span",{className:"text-slate-200 font-medium",children:"Chest X-Ray (TorchXRayVision)"})]}),c.jsx("span",{className:"text-cyan-400 font-semibold",children:((p=(f=i==null?void 0:i.models)==null?void 0:f.find(d=>d.kind==="chest_xray"))==null?void 0:p.status)||"Checking…"})]}),c.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800",children:[c.jsxs("div",{className:"flex items-center space-x-2",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-emerald-400"}),c.jsx("span",{className:"text-slate-200 font-medium",children:"Brain MRI (MONAI SegResNet)"})]}),c.jsx("span",{className:"text-indigo-400 font-semibold",children:((_=(x=i==null?void 0:i.models)==null?void 0:x.find(d=>d.kind==="mri"))==null?void 0:_.status)||"Checking…"})]}),c.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800",children:[c.jsxs("div",{className:"flex items-center space-x-2",children:[c.jsx("div",{className:"w-2 h-2 rounded-full bg-emerald-400"}),c.jsx("span",{className:"text-slate-200 font-medium",children:"Fracture Localization Model"})]}),c.jsx("span",{className:"text-blue-400 font-semibold",children:((m=(y=i==null?void 0:i.models)==null?void 0:y.find(d=>d.kind==="fracture"))==null?void 0:m.status)||"Checking…"})]})]})]}),c.jsxs("div",{className:"lg:col-span-7 p-5 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-4",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("h3",{className:"text-sm font-bold text-white tracking-wide",children:"Recent Examinations"}),c.jsx("button",{onClick:()=>t("/studies"),className:"text-xs text-cyan-400 hover:underline",children:"View all"})]}),c.jsx("div",{className:"space-y-2",children:e!=null&&e.recent_studies&&e.recent_studies.length>0?e.recent_studies.slice(0,5).map(d=>c.jsxs("div",{onClick:()=>{d.kind==="chest_xray"?t(`/chest-xray?studyId=${d.id}`):d.kind==="fracture"?t(`/fracture?studyId=${d.id}`):t(`/brain-mri?studyId=${d.id}`)},className:"p-3 rounded-lg bg-slate-900/50 hover:bg-slate-800/60 border border-slate-800 cursor-pointer flex items-center justify-between transition-colors",children:[c.jsxs("div",{className:"flex items-center space-x-3",children:[c.jsx("div",{className:"w-8 h-8 rounded bg-slate-800 flex items-center justify-center font-bold text-xs text-cyan-400",children:d.kind==="chest_xray"?"CXR":d.kind==="fracture"?"FX":"MRI"}),c.jsxs("div",{children:[c.jsxs("div",{className:"text-xs font-semibold text-white",children:[d.patient_name||"Patient"," (",d.patient_code||"P-0000",")"]}),c.jsxs("div",{className:"text-[10px] text-slate-400",children:[d.kind.replace("_"," ").toUpperCase()," • ",new Date(d.created_at).toLocaleString()]})]})]}),c.jsx("span",{className:"text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800",children:d.status})]},d.id)):c.jsx("div",{className:"text-center py-6 text-xs text-slate-500",children:"No studies recorded yet. Upload an image to start."})})]})]})]})},aT=()=>{const[t,e]=O.useState([]),[n,i]=O.useState(""),[r,s]=O.useState(!0),[a,o]=O.useState(!1),[l,u]=O.useState({patient_id:"",name:"",age:35,sex:"Female",phone:"",email:"",notes:""});O.useEffect(()=>{h()},[n]);const h=async()=>{s(!0);try{const p=await Zt.getPatients(n);e(p)}catch(p){console.error(p)}finally{s(!1)}},f=async p=>{var x,_;p.preventDefault();try{await Zt.createPatient(l),o(!1),u({patient_id:"",name:"",age:35,sex:"Female",phone:"",email:"",notes:""}),h()}catch(y){alert(((_=(x=y.response)==null?void 0:x.data)==null?void 0:_.detail)||"Failed to create patient")}};return c.jsxs("div",{className:"flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-bold text-white tracking-tight",children:"Patient Directory"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Manage clinical cohort records and examination histories."})]}),c.jsxs("button",{onClick:()=>o(!0),className:"flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all",children:[c.jsx(vp,{className:"w-4 h-4"}),c.jsx("span",{children:"New Patient"})]})]}),c.jsxs("div",{className:"relative max-w-md",children:[c.jsx(Yb,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-3"}),c.jsx("input",{type:"text",placeholder:"Search by patient ID or name...",value:n,onChange:p=>i(p.target.value),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"})]}),c.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:t.map(p=>c.jsxs("div",{className:"p-5 rounded-xl bg-[#111D33] border border-[#1E293B] hover:border-slate-700 transition-colors space-y-4",children:[c.jsxs("div",{className:"flex items-start justify-between",children:[c.jsxs("div",{className:"flex items-center space-x-3",children:[c.jsx("div",{className:"w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-cyan-400",children:p.name.slice(0,2).toUpperCase()}),c.jsxs("div",{children:[c.jsx("h3",{className:"text-sm font-bold text-white",children:p.name}),c.jsx("span",{className:"font-mono text-[11px] text-cyan-400 font-semibold",children:p.patient_id})]})]}),c.jsxs("span",{className:"text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium",children:[p.age,"y • ",p.sex]})]}),p.notes&&c.jsxs("p",{className:"text-xs text-slate-400 line-clamp-2 italic bg-[#0A111E] p-2.5 rounded-lg border border-slate-800",children:['"',p.notes,'"']}),c.jsxs("div",{className:"space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800",children:[p.phone&&c.jsxs("div",{className:"flex items-center space-x-2",children:[c.jsx(Xb,{className:"w-3.5 h-3.5 text-slate-500"}),c.jsx("span",{children:p.phone})]}),p.email&&c.jsxs("div",{className:"flex items-center space-x-2",children:[c.jsx(Gb,{className:"w-3.5 h-3.5 text-slate-500"}),c.jsx("span",{children:p.email})]})]})]},p.id))}),a&&c.jsx("div",{className:"fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4",children:c.jsxs("div",{className:"w-full max-w-md bg-[#0D1726] border border-[#1E293B] rounded-xl p-6 shadow-2xl space-y-5",children:[c.jsx("h2",{className:"text-base font-bold text-white",children:"Register New Patient"}),c.jsxs("form",{onSubmit:f,className:"space-y-4 text-xs",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-slate-400 mb-1 font-medium",children:"Patient ID"}),c.jsx("input",{type:"text",required:!0,placeholder:"e.g. P-00125",value:l.patient_id,onChange:p=>u({...l,patient_id:p.target.value}),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-slate-400 mb-1 font-medium",children:"Full Name"}),c.jsx("input",{type:"text",required:!0,placeholder:"e.g. Robert Johnson",value:l.name,onChange:p=>u({...l,name:p.target.value}),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-slate-400 mb-1 font-medium",children:"Age"}),c.jsx("input",{type:"number",min:"0",max:"120",required:!0,value:l.age,onChange:p=>u({...l,age:Number(p.target.value)}),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-slate-400 mb-1 font-medium",children:"Biological Sex"}),c.jsxs("select",{value:l.sex,onChange:p=>u({...l,sex:p.target.value}),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500",children:[c.jsx("option",{value:"Female",children:"Female"}),c.jsx("option",{value:"Male",children:"Male"}),c.jsx("option",{value:"Other",children:"Other"}),c.jsx("option",{value:"Unknown",children:"Unknown"})]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-slate-400 mb-1 font-medium",children:"Clinical Notes"}),c.jsx("textarea",{rows:3,placeholder:"Chief complaint, symptoms, or study notes...",value:l.notes,onChange:p=>u({...l,notes:p.target.value}),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"})]}),c.jsxs("div",{className:"flex items-center justify-end space-x-3 pt-3 border-t border-slate-800",children:[c.jsx("button",{type:"button",onClick:()=>o(!1),className:"px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold",children:"Cancel"}),c.jsx("button",{type:"submit",className:"px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold",children:"Save Patient"})]})]})]})})]})},oT=()=>{const t=yr(),[e,n]=O.useState([]),[i,r]=O.useState(""),[s,a]=O.useState(""),[o,l]=O.useState(""),[u,h]=O.useState(""),[f,p]=O.useState(""),[x,_]=O.useState("newest"),[y,m]=O.useState(!1),[d,g]=O.useState(0),[v,S]=O.useState(""),[R,w]=O.useState(!0),T=O.useRef(0);O.useEffect(()=>{P()},[i,s,o,u,f,x,y,d]);const P=async()=>{const C=++T.current;w(!0);try{const H=await Zt.getExaminations(i,s,{q:o,date_from:u||void 0,date_to:f||void 0,order:x,include_demo:y,offset:d*50});C===T.current&&(n(H),S(""))}catch{C===T.current&&S("Study list could not be loaded.")}finally{C===T.current&&w(!1)}},M=C=>C==="chest_xray"?c.jsx(ou,{className:"w-4 h-4 text-cyan-400"}):C==="fracture"?c.jsx(au,{className:"w-4 h-4 text-blue-400"}):c.jsx(pa,{className:"w-4 h-4 text-indigo-400"}),E=C=>{C.kind==="chest_xray"?t(`/chest-xray?studyId=${C.id}`):C.kind==="fracture"?t(`/fracture?studyId=${C.id}`):t(`/brain-mri?studyId=${C.id}`)};return c.jsxs("div",{className:"flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-bold text-white tracking-tight",children:"Study Catalog"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Review radiological examinations, analysis results, and derived assets."})]}),c.jsxs("div",{className:"flex items-center space-x-3",children:[c.jsxs("select",{value:i,"aria-label":"Modality filter",onChange:C=>{r(C.target.value),g(0)},className:"bg-[#111D33] border border-[#1E293B] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500",children:[c.jsx("option",{value:"",children:"All Modalities"}),c.jsx("option",{value:"chest_xray",children:"Chest X-Ray"}),c.jsx("option",{value:"fracture",children:"Fracture X-Ray"}),c.jsx("option",{value:"mri",children:"Brain MRI"})]}),c.jsxs("select",{value:s,"aria-label":"Status filter",onChange:C=>{a(C.target.value),g(0)},className:"bg-[#111D33] border border-[#1E293B] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500",children:[c.jsx("option",{value:"",children:"All Statuses"}),c.jsx("option",{value:"COMPLETED",children:"Completed"}),c.jsx("option",{value:"PROCESSING",children:"Processing"}),c.jsx("option",{value:"AWAITING_SELECTION",children:"Review series"}),c.jsx("option",{value:"CANCELLED",children:"Cancelled"}),c.jsx("option",{value:"FAILED",children:"Failed"})]})]})]}),c.jsxs("div",{className:"flex gap-3 items-center flex-wrap text-xs",children:[c.jsx("input",{"aria-label":"Search studies",type:"search",value:o,placeholder:"Search patient or study ID",onChange:C=>{l(C.target.value),g(0)}}),c.jsxs("label",{children:["From ",c.jsx("input",{"aria-label":"From date",type:"date",value:u,onChange:C=>{h(C.target.value),g(0)}})]}),c.jsxs("label",{children:["To ",c.jsx("input",{"aria-label":"To date",type:"date",value:f,onChange:C=>{p(C.target.value),g(0)}})]}),c.jsxs("select",{"aria-label":"Study sort order",value:x,onChange:C=>_(C.target.value),children:[c.jsx("option",{value:"newest",children:"Newest first"}),c.jsx("option",{value:"oldest",children:"Oldest first"})]}),c.jsxs("label",{className:"check-row",children:[c.jsx("input",{type:"checkbox",checked:y,onChange:C=>{m(C.target.checked),g(0)}}),"Include test / legacy demo"]})]}),v&&c.jsx("div",{className:"error-box",role:"alert",children:v}),c.jsx("div",{className:"rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden",children:c.jsxs("table",{className:"w-full text-left text-xs",children:[c.jsx("thead",{className:"bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]",children:c.jsxs("tr",{children:[c.jsx("th",{className:"px-5 py-3",children:"Modality"}),c.jsx("th",{className:"px-5 py-3",children:"Study ID"}),c.jsx("th",{className:"px-5 py-3",children:"Patient"}),c.jsx("th",{className:"px-5 py-3",children:"Status"}),c.jsx("th",{className:"px-5 py-3",children:"Created"}),c.jsx("th",{className:"px-5 py-3 text-right",children:"Action"})]})}),c.jsx("tbody",{className:"divide-y divide-[#1E293B]",children:e.length>0?e.map(C=>c.jsxs("tr",{className:"hover:bg-slate-900/50 transition-colors",children:[c.jsxs("td",{className:"px-5 py-3.5 flex items-center space-x-2.5 font-semibold text-white",children:[c.jsx("div",{className:"w-7 h-7 rounded bg-slate-800 flex items-center justify-center",children:M(C.kind)}),c.jsx("span",{children:C.kind==="chest_xray"?"Chest X-Ray":C.kind==="fracture"?"Fracture Scanner":"Brain MRI 3D"})]}),c.jsxs("td",{className:"px-5 py-3.5 font-mono text-cyan-400 font-semibold",children:[C.id.slice(0,10),C.is_demo&&c.jsx("span",{className:"block text-[9px] text-amber-400 mt-1",children:"TEST / LEGACY DEMO"})]}),c.jsxs("td",{className:"px-5 py-3.5 text-slate-300 font-medium",children:[C.patient_name||"Patient"," ",c.jsxs("span",{className:"text-slate-500 text-[11px]",children:["(",C.patient_code||"ID unavailable",")"]})]}),c.jsx("td",{className:"px-5 py-3.5",children:c.jsx("span",{className:`px-2 py-0.5 rounded text-[10px] font-semibold border ${C.status==="COMPLETED"?"bg-emerald-950/80 border-emerald-800 text-emerald-400":C.status==="PROCESSING"?"bg-blue-950/80 border-blue-800 text-blue-400":"bg-red-950/80 border-red-800 text-red-400"}`,children:C.status})}),c.jsx("td",{className:"px-5 py-3.5 text-slate-400",children:new Date(C.created_at).toLocaleString()}),c.jsx("td",{className:"px-5 py-3.5 text-right",children:c.jsxs("button",{onClick:()=>E(C),className:"px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold text-[11px] inline-flex items-center space-x-1",children:[c.jsx("span",{children:"Open"}),c.jsx(Za,{className:"w-3 h-3"})]})})]},C.id)):c.jsx("tr",{children:c.jsx("td",{colSpan:6,className:"text-center py-10 text-slate-500",children:R?"Loading studies…":"No matching studies found."})})})]})}),c.jsxs("div",{className:"flex justify-end gap-3 items-center text-xs",children:[c.jsx("button",{className:"btn",disabled:d===0||R,onClick:()=>g(d-1),children:"Previous"}),c.jsxs("span",{children:["Page ",d+1]}),c.jsx("button",{className:"btn",disabled:e.length<50||R,onClick:()=>g(d+1),children:"Next"})]})]})},lT=()=>{const[t,e]=O.useState([]),[n,i]=O.useState(!0);O.useEffect(()=>{r()},[]);const r=async()=>{i(!0);try{const o=await Zt.getReports();e(o)}catch(o){console.error(o)}finally{i(!1)}},s=o=>{window.open(`/api/reports/${o}/pdf?download=true`,"_blank")},a=o=>{window.open(`/api/reports/${o}/preview`,"_blank")};return c.jsxs("div",{className:"flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-bold text-white tracking-tight",children:"Research PDF Reports"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Stored study reports with source images, model availability and SHA-256 checksums."})]}),c.jsx("div",{className:"rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden",children:c.jsxs("table",{className:"w-full text-left text-xs",children:[c.jsx("thead",{className:"bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]",children:c.jsxs("tr",{children:[c.jsx("th",{className:"px-5 py-3",children:"Report ID"}),c.jsx("th",{className:"px-5 py-3",children:"Patient"}),c.jsx("th",{className:"px-5 py-3",children:"Modality"}),c.jsx("th",{className:"px-5 py-3",children:"SHA-256 Hash"}),c.jsx("th",{className:"px-5 py-3",children:"Generated"}),c.jsx("th",{className:"px-5 py-3 text-right",children:"Actions"})]})}),c.jsx("tbody",{className:"divide-y divide-[#1E293B]",children:t.length>0?t.map(o=>{var l,u,h,f;return c.jsxs("tr",{className:"hover:bg-slate-900/50 transition-colors",children:[c.jsx("td",{className:"px-5 py-3.5 font-mono text-cyan-400 font-semibold",children:o.id.slice(0,10).toUpperCase()}),c.jsxs("td",{className:"px-5 py-3.5 text-white font-medium",children:[((l=o.examination)==null?void 0:l.patient_name)||"Patient"," (",((u=o.examination)==null?void 0:u.patient_code)||"P-0000",")"]}),c.jsx("td",{className:"px-5 py-3.5 text-slate-300 capitalize",children:(h=o.examination)!=null&&h.kind?o.examination.kind.replace("_"," "):"Medical Examination"}),c.jsxs("td",{className:"px-5 py-3.5 font-mono text-[10px] text-slate-400",children:[(f=o.sha256)==null?void 0:f.slice(0,16),"..."]}),c.jsx("td",{className:"px-5 py-3.5 text-slate-400",children:new Date(o.created_at).toLocaleString()}),c.jsxs("td",{className:"px-5 py-3.5 text-right space-x-2",children:[c.jsxs("button",{onClick:()=>a(o.id),className:"px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-[11px] inline-flex items-center space-x-1",children:[c.jsx(kb,{className:"w-3.5 h-3.5 text-cyan-400"}),c.jsx("span",{children:"Preview"})]}),c.jsxs("button",{onClick:()=>s(o.id),className:"px-2.5 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-[11px] inline-flex items-center space-x-1",children:[c.jsx(Fb,{className:"w-3.5 h-3.5"}),c.jsx("span",{children:"PDF"})]})]})]},o.id)}):c.jsx("tr",{children:c.jsx("td",{colSpan:6,className:"text-center py-10 text-slate-500",children:"No reports generated yet."})})})]})})]})},cT=()=>{const[t,e]=O.useState(null),[n,i]=O.useState(!0),[r,s]=O.useState(null);O.useEffect(()=>{a()},[]);const a=async()=>{i(!0);try{const l=await Zt.getModels();e(l)}catch(l){console.error(l)}finally{i(!1)}},o=async l=>{var u,h;s(l);try{await Zt.verifyModel(l),await a()}catch(f){alert(((h=(u=f.response)==null?void 0:u.data)==null?void 0:h.detail)||"Verification error")}finally{s(null)}};return c.jsxs("div",{className:"flex-1 p-8 space-y-8 bg-[#070B14] overflow-y-auto",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-bold text-white tracking-tight",children:"AI Model Registry & Provenance"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Inspection, cryptographic verification, and runtime hardware status for locked imaging pipelines."})]}),c.jsx("div",{className:"neutral-note",children:"Reconstruction and image viewing use the installed imaging libraries. AI analysis additionally requires its optional runtime and a compatible trained checkpoint with a verified manifest. Installing a library alone does not install trained weights."}),c.jsxs("div",{className:"space-y-4",children:[c.jsx("h2",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Configured Neural Architectures"}),c.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-5",children:t==null?void 0:t.models.map(l=>c.jsxs("div",{className:"p-5 rounded-xl bg-[#111D33] border border-[#1E293B] flex flex-col justify-between space-y-4",children:[c.jsxs("div",{className:"space-y-3",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("div",{className:"w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400",children:c.jsx(Vr,{className:"w-5 h-5"})}),c.jsx("span",{className:`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${l.status==="READY"?"bg-emerald-950/80 border-emerald-800 text-emerald-400":"bg-amber-950/80 border-amber-800 text-amber-400"}`,children:l.status})]}),c.jsxs("div",{children:[c.jsx("h3",{className:"text-sm font-bold text-white",children:l.name}),c.jsxs("div",{className:"text-[11px] text-slate-400 font-mono mt-0.5 capitalize",children:["Modality: ",l.kind.replace("_"," ")]})]}),c.jsxs("div",{className:"p-3 rounded-lg bg-[#0D1726] border border-slate-800 space-y-1.5 text-xs",children:[c.jsxs("div",{className:"flex justify-between text-slate-400 text-[11px]",children:[c.jsx("span",{children:"Runtime Device:"}),c.jsx("span",{className:"font-semibold text-white font-mono",children:l.device||"Not loaded"})]}),c.jsxs("div",{className:"flex justify-between text-slate-400 text-[11px]",children:[c.jsx("span",{children:"Weights Hash:"}),c.jsx("span",{className:"font-mono text-cyan-400 text-[10px]",children:l.loaded?"SHA-256 verified":"Not verified"})]}),c.jsx("div",{className:"text-[11px] text-slate-400 leading-tight pt-1 border-t border-slate-800",children:l.reason||"Installed and available for study inference."})]})]}),c.jsxs("button",{onClick:()=>o(l.kind),disabled:r===l.kind,className:"w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center space-x-2 border border-slate-700 transition-colors",children:[c.jsx(qb,{className:`w-3.5 h-3.5 ${r===l.kind?"animate-spin":""}`}),c.jsx("span",{children:r===l.kind?"Verifying...":"Verify & Reload Checkpoint"})]})]},l.kind))})]}),c.jsxs("div",{className:"space-y-4",children:[c.jsx("h2",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider",children:"Local Medical AI Libraries"}),c.jsx("div",{className:"rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden",children:c.jsxs("table",{className:"w-full text-left text-xs",children:[c.jsx("thead",{className:"bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]",children:c.jsxs("tr",{children:[c.jsx("th",{className:"px-5 py-3",children:"Package Name"}),c.jsx("th",{className:"px-5 py-3",children:"Installed Version"}),c.jsx("th",{className:"px-5 py-3",children:"Status"}),c.jsx("th",{className:"px-5 py-3",children:"Diagnostics Note"})]})}),c.jsx("tbody",{className:"divide-y divide-[#1E293B]",children:t==null?void 0:t.packages.map(l=>c.jsxs("tr",{className:"hover:bg-slate-900/50",children:[c.jsx("td",{className:"px-5 py-3 font-semibold text-white font-mono",children:l.name}),c.jsx("td",{className:"px-5 py-3 font-mono text-cyan-400",children:l.version||"Not Detected"}),c.jsx("td",{className:"px-5 py-3",children:c.jsx("span",{className:`px-2 py-0.5 rounded text-[10px] font-semibold border ${l.status==="READY"?"bg-emerald-950/80 border-emerald-800 text-emerald-400":"bg-slate-800 border-slate-700 text-slate-400"}`,children:l.status})}),c.jsx("td",{className:"px-5 py-3 text-slate-400",children:l.note})]},l.name))})]})})]})]})},uT=()=>{const[t,e]=O.useState([]),[n,i]=O.useState(!0);O.useEffect(()=>{r()},[]);const r=async()=>{i(!0);try{const s=await Zt.getAuditLogs();e(s)}catch(s){console.error(s)}finally{i(!1)}};return c.jsxs("div",{className:"flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-bold text-white tracking-tight",children:"HIPAA Security Audit Trail"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Immutable access, ingestion, and report generation logging."})]}),c.jsx("div",{className:"rounded-xl bg-[#111D33] border border-[#1E293B] overflow-hidden",children:c.jsxs("table",{className:"w-full text-left text-xs",children:[c.jsx("thead",{className:"bg-[#0D1726] border-b border-[#1E293B] text-slate-400 font-semibold uppercase tracking-wider text-[10px]",children:c.jsxs("tr",{children:[c.jsx("th",{className:"px-5 py-3",children:"Timestamp"}),c.jsx("th",{className:"px-5 py-3",children:"User ID"}),c.jsx("th",{className:"px-5 py-3",children:"Action Event"}),c.jsx("th",{className:"px-5 py-3",children:"Target / Resource"}),c.jsx("th",{className:"px-5 py-3",children:"Audit Details"})]})}),c.jsx("tbody",{className:"divide-y divide-[#1E293B]",children:t.length>0?t.map(s=>c.jsxs("tr",{className:"hover:bg-slate-900/50",children:[c.jsx("td",{className:"px-5 py-3 text-slate-300 font-mono text-[11px]",children:new Date(s.created_at).toLocaleString()}),c.jsx("td",{className:"px-5 py-3 font-mono text-cyan-400 font-semibold",children:s.user_id?`User #${s.user_id}`:"System"}),c.jsx("td",{className:"px-5 py-3",children:c.jsx("span",{className:"px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 border border-slate-700 text-slate-200 uppercase font-mono",children:s.action})}),c.jsx("td",{className:"px-5 py-3 font-mono text-slate-300 text-[11px]",children:s.target||"—"}),c.jsx("td",{className:"px-5 py-3 text-slate-400 max-w-xs truncate",children:s.detail||"—"})]},s.id)):c.jsx("tr",{children:c.jsx("td",{colSpan:5,className:"text-center py-10 text-slate-500",children:"No security audit events recorded."})})})]})})]})},dT=()=>{const[t,e]=O.useState({institution_name:"",report_footer:""}),[n,i]=O.useState(!1);O.useEffect(()=>{Zt.getSettings().then(e)},[]);const r=async s=>{s.preventDefault();try{await Zt.updateSettings(t),i(!0),setTimeout(()=>i(!1),3e3)}catch{alert("Failed to save settings")}};return c.jsxs("div",{className:"flex-1 p-8 space-y-6 bg-[#070B14] overflow-y-auto max-w-2xl",children:[c.jsxs("div",{children:[c.jsx("h1",{className:"text-xl font-bold text-white tracking-tight",children:"Workstation Configuration"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Configure clinical institution metadata and PDF reporting parameters."})]}),c.jsxs("form",{onSubmit:r,className:"p-6 rounded-xl bg-[#111D33] border border-[#1E293B] space-y-5 text-xs",children:[c.jsxs("div",{children:[c.jsxs("label",{className:"block text-slate-300 font-semibold mb-1.5 flex items-center space-x-2",children:[c.jsx(Ib,{className:"w-4 h-4 text-cyan-400"}),c.jsx("span",{children:"Healthcare / Research Institution Name"})]}),c.jsx("input",{type:"text",required:!0,value:t.institution_name,onChange:s=>e({...t,institution_name:s.target.value}),className:"w-full bg-[#0D1726] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"}),c.jsx("span",{className:"text-[11px] text-slate-500 mt-1 block",children:"Displayed on generated diagnostic PDF report headers."})]}),c.jsxs("div",{children:[c.jsxs("label",{className:"block text-slate-300 font-semibold mb-1.5 flex items-center space-x-2",children:[c.jsx(Y_,{className:"w-4 h-4 text-blue-400"}),c.jsx("span",{children:"PDF Legal & Regulatory Disclaimer"})]}),c.jsx("textarea",{rows:4,required:!0,value:t.report_footer,onChange:s=>e({...t,report_footer:s.target.value}),className:"w-full bg-[#0D1726] border border-[#1E293B] rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500 leading-relaxed"})]}),c.jsxs("div",{className:"pt-3 border-t border-slate-800 flex items-center justify-between",children:[n?c.jsxs("span",{className:"text-xs text-emerald-400 flex items-center space-x-1 font-semibold",children:[c.jsx(Rc,{className:"w-4 h-4"}),c.jsx("span",{children:"Settings saved successfully"})]}):c.jsx("span",{}),c.jsxs("button",{type:"submit",className:"px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center space-x-2 shadow-lg shadow-blue-500/20",children:[c.jsx($b,{className:"w-4 h-4"}),c.jsx("span",{children:"Save Configuration"})]})]})]})]})},hT=({onLoginSuccess:t})=>{const e=yr(),[n,i]=O.useState("drsmith"),[r,s]=O.useState("radiologist123"),[a,o]=O.useState(!1),[l,u]=O.useState(null),h=async f=>{var p,x;f.preventDefault(),o(!0),u(null);try{const _=await Ph.login(n,r);t(_.user),e("/")}catch(_){u(((x=(p=_.response)==null?void 0:p.data)==null?void 0:x.detail)||"Invalid username or password")}finally{o(!1)}};return c.jsx("div",{className:"min-h-screen bg-[#070B14] flex flex-col items-center justify-center p-4",children:c.jsxs("div",{className:"w-full max-w-md space-y-8",children:[c.jsxs("div",{className:"text-center space-y-3",children:[c.jsx("div",{className:"w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-xl shadow-cyan-500/20 mx-auto",children:c.jsx(H_,{className:"w-6 h-6 text-white"})}),c.jsxs("div",{children:[c.jsx("h1",{className:"text-2xl font-bold text-white tracking-tight",children:"MedAI Workstation"}),c.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"AI-Assisted Medical Imaging & Analysis Platform"})]})]}),c.jsxs("div",{className:"p-8 rounded-2xl bg-[#0D1726] border border-[#1E293B] shadow-2xl space-y-6",children:[c.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-slate-800",children:[c.jsx("span",{className:"text-xs font-bold text-slate-300 uppercase tracking-wider",children:"Clinician Sign In"}),c.jsx("span",{className:"text-[10px] font-semibold px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-800",children:"Local Mode"})]}),l&&c.jsxs("div",{className:"p-3 rounded-lg bg-red-950/40 border border-red-800/80 text-red-300 text-xs flex items-center space-x-2",children:[c.jsx(Ub,{className:"w-4 h-4 shrink-0"}),c.jsx("span",{children:l})]}),c.jsxs("form",{onSubmit:h,className:"space-y-4 text-xs",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-slate-300 font-semibold mb-1.5",children:"Username"}),c.jsxs("div",{className:"relative",children:[c.jsx(eT,{className:"w-4 h-4 text-slate-500 absolute left-3 top-3"}),c.jsx("input",{type:"text",required:!0,value:n,onChange:f=>i(f.target.value),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg pl-9 pr-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-slate-300 font-semibold mb-1.5",children:"Password"}),c.jsxs("div",{className:"relative",children:[c.jsx(Hb,{className:"w-4 h-4 text-slate-500 absolute left-3 top-3"}),c.jsx("input",{type:"password",required:!0,value:r,onChange:f=>s(f.target.value),className:"w-full bg-[#111D33] border border-[#1E293B] rounded-lg pl-9 pr-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"})]})]}),c.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1",children:[c.jsx("div",{className:"font-semibold text-slate-300",children:"Default Staff Account:"}),c.jsx("div",{className:"font-mono text-cyan-400",children:"drsmith / radiologist123"})]}),c.jsxs("button",{type:"submit",disabled:a,className:"w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20 transition-all disabled:opacity-50",children:[c.jsx("span",{children:a?"Authenticating...":"Enter Workstation"}),c.jsx(Za,{className:"w-4 h-4"})]})]})]}),c.jsx("div",{className:"text-center text-[11px] text-slate-500",children:"Academic and research demonstration platform. Not for clinical treatment decisions."})]})})},qi=t=>{var e,n;return typeof((n=(e=t.response)==null?void 0:e.data)==null?void 0:n.detail)=="string"?t.response.data.detail:t.message||"Request failed"},Zu=["QUEUED","PROCESSING","UPLOADED"];function Q_(t,e){const[n,i]=vM(),r=e||n.get("studyId"),[s,a]=O.useState(null),[o,l]=O.useState(""),[u,h]=O.useState(!1),[f,p]=O.useState(!1),[x,_]=O.useState(0),y=O.useRef(null);O.useEffect(()=>{let S=!0;return a(null),l(""),r?(h(!0),(async()=>{try{const w=await Zt.getExamination(r);if(!S)return;if(w.kind!==t)throw new Error("This study belongs to a different imaging module");a(w),h(!1),window.dispatchEvent(new CustomEvent("medai-study",{detail:w}))}catch(w){S&&(l(qi(w)),h(!1))}})(),()=>{S=!1}):void 0},[r,t]),O.useEffect(()=>()=>{var S;(S=y.current)==null||S.abort(),window.dispatchEvent(new CustomEvent("medai-study",{detail:null}))},[]);async function m(S,R,w){l(""),p(!0),_(0);const T=new AbortController;y.current=T;try{const P=new FormData;P.append("patient_id",String(R)),P.append("kind",t),P.append("options",JSON.stringify({run_model:!0,synthetic_test:w})),S.forEach(E=>P.append("files",E,E.name));const M=await ft.post("/examinations",P,{signal:T.signal,onUploadProgress:E=>_(Math.round(100*E.loaded/(E.total||E.loaded)))});i({studyId:M.data.id})}catch(P){P.code!=="ERR_CANCELED"&&l(qi(P))}finally{p(!1),y.current=null}}async function d(){var S;if((S=y.current)==null||S.abort(),s&&[...Zu,"AWAITING_SELECTION"].includes(s.status))try{await ft.post(`/examinations/${s.id}/cancel`),a({...s,status:"CANCELLED",stage:"Cancelled"})}catch(R){l(qi(R))}}async function g(S){if(s){l("");try{await ft.post(`/examinations/${s.id}/run`,S);const R=await Zt.getExamination(s.id);a(R),i({studyId:s.id,run:String(Date.now())})}catch(R){l(qi(R))}}}O.useEffect(()=>{if(!s||!Zu.includes(s.status))return;let S=!0;const R=setTimeout(async()=>{try{const w=await Zt.getExamination(s.id);S&&a(w)}catch(w){S&&l(qi(w))}},900);return()=>{S=!1,clearTimeout(R)}},[s]);function v(){i({}),a(null),l(""),window.dispatchEvent(new CustomEvent("medai-study",{detail:null}))}return{study:s,error:o,setError:l,loading:u,uploading:f,progress:x,upload:m,cancel:d,run:g,reset:v,busy:!!s&&Zu.includes(s.status)}}function ey({mri:t,uploading:e,progress:n,onUpload:i,onCancel:r}){const[s,a]=O.useState([]),[o,l]=O.useState([]),[u,h]=O.useState(""),[f,p]=O.useState(""),[x,_]=O.useState(!1),[y,m]=O.useState(!1),d=O.useRef(null),g=O.useRef(null);O.useEffect(()=>{Zt.getPatients().then(l).catch(R=>p(qi(R)))},[]);const v=R=>{if(p(""),!t&&R.length!==1)return p("Select exactly one X-ray image.");if(R.length>1e3||R.reduce((T,P)=>T+P.size,0)>500*1024**2)return p("Upload one study at a time: maximum 500 MB and 1,000 direct files (or a ZIP).");const w=t?/\.(dcm|dicom|zip|nii|nii\.gz)$/i:/\.(png|jpe?g|dcm|dicom)$/i;if(R.some(T=>!w.test(T.name)&&!(t&&!T.name.includes("."))))return p("Unsupported files. Choose only the formats listed below.");a(R)};async function S(R){if(R.preventDefault(),_(!1),e)return;const w=Array.from(R.dataTransfer.items),T=async P=>{if(P.isFile)return[await new Promise((C,H)=>P.file(C,H))];const M=P.createReader();let E=[];for(;;){const C=await new Promise((H,B)=>M.readEntries(H,B));if(!C.length)break;for(const H of C)if(E.push(...await T(H)),E.length>1e3)throw new Error("Too many files in folder")}return E};try{const P=w.map(M=>{var E;return(E=M.webkitGetAsEntry)==null?void 0:E.call(M)}).filter(Boolean);v(P.length?(await Promise.all(P.map(T))).flat():Array.from(R.dataTransfer.files))}catch(P){p(qi(P))}}return c.jsxs("section",{className:"panel upload-panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(Cg,{size:16}),c.jsx("h2",{children:t?"Import MRI study":"Upload radiograph"}),c.jsx("span",{className:"muted ml-auto",children:"Local processing"})]}),c.jsxs("div",{className:"panel-body",children:[c.jsxs("div",{className:"upload-fields",children:[c.jsxs("label",{children:["Patient record",c.jsxs("select",{"aria-label":"Patient record",value:u,onChange:R=>h(R.target.value),disabled:e,children:[c.jsx("option",{value:"",children:"Select a patient"}),o.map(R=>c.jsxs("option",{value:R.id,children:[R.patient_id," · ",R.name]},R.id))]})]}),c.jsx(c_,{to:"/patients",className:"text-link",children:"Manage patients →"})]}),c.jsxs("div",{className:`dropzone ${x?"dragging":""}`,onDragOver:R=>{R.preventDefault(),_(!0)},onDragLeave:()=>_(!1),onDrop:S,children:[c.jsx("div",{className:"upload-icon",children:c.jsx(Cg,{size:28,strokeWidth:1.4})}),c.jsx("h3",{children:t?"Drop MRI folder or ZIP here":"Drop one X-ray image here"}),c.jsx("p",{children:t?"Import a complete slice series or a 3D NIfTI volume.":"The source image is retained for inspection and reporting."}),c.jsxs("div",{className:"button-row",children:[c.jsxs("button",{className:"btn primary",disabled:e,onClick:()=>{var R;return(R=d.current)==null?void 0:R.click()},children:[c.jsx(Ag,{size:15}),t?"Browse MRI series":"Browse X-ray image"]}),t&&c.jsxs("button",{className:"btn",disabled:e,onClick:()=>{var R;return(R=g.current)==null?void 0:R.click()},children:[c.jsx(gp,{size:15}),"Browse folder"]})]}),c.jsxs("small",{children:[t?"DICOM · NIfTI (.nii / .nii.gz) · ZIP":"PNG · JPEG · Single-frame DICOM"," · Up to 500 MB"]}),c.jsx("input",{ref:d,"aria-label":t?"MRI files":"X-ray file",type:"file",accept:t?".dcm,.dicom,.nii,.gz,.zip":".png,.jpg,.jpeg,.dcm,.dicom",multiple:t,hidden:!0,onChange:R=>{v(Array.from(R.target.files||[])),R.target.value=""}}),t&&c.jsx("input",{ref:g,"aria-label":"MRI folder",type:"file",multiple:!0,hidden:!0,webkitdirectory:"",directory:"",onChange:R=>{v(Array.from(R.target.files||[])),R.target.value=""}})]}),s.length>0&&c.jsxs("div",{className:"file-summary",children:[c.jsx(Ag,{size:18}),c.jsxs("div",{children:[c.jsx("strong",{children:s.length===1?s[0].name:`${s.length} files selected`}),c.jsxs("small",{children:[(s.reduce((R,w)=>R+w.size,0)/1024**2).toFixed(1)," MB · ",t?"Geometry will be validated before reconstruction":"Ready for image validation"]})]}),c.jsx("button",{className:"icon-btn ml-auto",title:"Clear selected files",disabled:e,onClick:()=>a([]),children:c.jsx(tT,{size:16})})]}),c.jsxs("label",{className:"check-row",children:[c.jsx("input",{type:"checkbox",checked:y,onChange:R=>m(R.target.checked)}),"This is research/test input (exclude from clinical-study counts)"]}),f&&c.jsx("div",{className:"error-box",role:"alert",children:f}),e?c.jsxs("div",{className:"upload-progress",children:[c.jsxs("div",{className:"between",children:[c.jsx("span",{children:n<100?`Uploading ${n}%`:"Upload received · creating study"}),c.jsx("button",{className:"text-link",onClick:r,children:"Cancel upload"})]}),c.jsx("progress",{value:n,max:"100"})]}):c.jsxs("div",{className:"between upload-bottom",children:[c.jsxs("span",{className:"muted",children:[c.jsx(Y_,{size:14}),t?"No inference runs during series review":"AI runs only with a verified model"]}),c.jsx("button",{className:"btn primary",disabled:!s.length||!u,onClick:()=>i(s,Number(u),y),children:t?"Upload & validate series":"Upload & analyze"})]})]})]})}function Cc(){return c.jsxs("div",{className:"disclaimer",children:[c.jsx(xp,{size:14}),c.jsx("span",{children:"AI-generated analysis is intended for educational and research purposes and should not be used as a substitute for evaluation by a qualified healthcare professional."})]})}function fT({study:t}){const[e,n]=O.useState(!1),[i,r]=O.useState(""),[s,a]=O.useState("");async function o(){n(!0),r("");try{const l=await Zt.createReport(t.id);a(l.id)}catch(l){r(qi(l))}finally{n(!1)}}return c.jsxs("div",{className:"report-action",children:[c.jsxs("button",{className:"btn primary wide",disabled:e||!["COMPLETED","FAILED"].includes(t.status)||t.options.demo_mode||t.options.legacy_import,onClick:o,children:[c.jsx(jb,{size:16}),e?"Generating report…":"Generate PDF report"]}),s&&c.jsxs("div",{className:"button-row",children:[c.jsx("a",{className:"btn wide",href:`/api/reports/${s}/preview`,target:"_blank",rel:"noreferrer",children:"Open report"}),c.jsx("a",{className:"text-link",href:`/api/reports/${s}/pdf?download=true`,children:"Download"})]}),i&&c.jsx("p",{className:"error-box",children:i})]})}function ty({study:t}){var s,a,o,l,u;const e=t.result,n=t.kind==="mri",i=!!(e!=null&&e.inference_executed),r=((s=e==null?void 0:e.model)==null?void 0:s.status)||"NOT_RUN";return c.jsxs("aside",{className:"result-column",children:[c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(Vr,{size:16}),c.jsx("h2",{children:"Analysis & results"})]}),c.jsxs("div",{className:"panel-body",children:[n&&c.jsxs("div",{className:"status-line",children:[c.jsx("span",{children:"3D reconstruction"}),c.jsx("span",{className:"badge success",children:"AVAILABLE"})]}),c.jsxs("div",{className:`model-state ${i?"ready":""}`,children:[i?c.jsx(W_,{size:18}):c.jsx(Vr,{size:18}),c.jsxs("div",{children:[c.jsx("strong",{children:i?"AI ANALYSIS COMPLETED":r==="INPUT_REQUIRED"?"ADDITIONAL INPUTS REQUIRED":r==="ERROR"?"MODEL ERROR":r==="NOT_RUN"?"AI NOT RUN":"MODEL UNAVAILABLE"}),c.jsx("small",{children:n?"Optional tumor segmentation":"Assistive image analysis"})]})]}),c.jsxs("dl",{className:"metadata",children:[c.jsx("dt",{children:"Model"}),c.jsx("dd",{children:((a=e==null?void 0:e.model)==null?void 0:a.name)||"Not configured"}),c.jsx("dt",{children:"Version"}),c.jsx("dd",{children:((o=e==null?void 0:e.model)==null?void 0:o.version)||"Not available"}),c.jsx("dt",{children:"Input type"}),c.jsx("dd",{children:n?"T1 / T1ce / T2 / FLAIR volumes":t.kind==="fracture"?"Pediatric wrist radiograph":"Single chest radiograph"}),c.jsx("dt",{children:"Processing time"}),c.jsx("dd",{children:t.processing_seconds!=null?`${t.processing_seconds}s`:"—"}),c.jsx("dt",{children:"Status"}),c.jsx("dd",{children:r.replace(/_/g," ")})]}),!i&&c.jsx("p",{className:"muted model-reason",children:(e==null?void 0:e.model_error)||"No verified inference output is available for this study."}),n&&c.jsx("div",{className:"modality-chips",children:["t1","t1ce","t2","flair"].map(h=>{var f,p,x,_;return c.jsxs("span",{className:(p=(f=e==null?void 0:e.metadata_json)==null?void 0:f.modalities)!=null&&p[h]?"present":"",children:[(_=(x=e==null?void 0:e.metadata_json)==null?void 0:x.modalities)!=null&&_[h]?"✓":"−"," ",h.toUpperCase()]},h)})})]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-title",children:c.jsx("h2",{children:t.kind==="chest_xray"?"Pathology scores":"Findings & measurements"})}),c.jsx("div",{className:"panel-body",children:i?c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"prediction-list",children:e.predictions.length?e.predictions.map((h,f)=>c.jsxs("div",{className:"prediction",children:[c.jsx("span",{children:h.label||h.region}),c.jsx("strong",{children:typeof h.score=="number"?`${(h.score*100).toFixed(1)}%`:typeof h.confidence=="number"?`${(h.confidence*100).toFixed(1)}%`:h.volume_cm3!=null?`${h.volume_cm3} cm³`:"Model output"})]},f)):c.jsx("p",{className:"muted",children:"No regions above the configured threshold. This does not exclude disease."})}),c.jsx("dl",{className:"metadata",children:Object.entries(e.measurements).filter(([h])=>!h.includes("voxel_count")).map(([h,f])=>c.jsxs(qs.Fragment,{children:[c.jsx("dt",{children:h.replace(/_/g," ")}),c.jsx("dd",{children:Array.isArray(f)?f.join(" × "):String(f)})]},h))})]}):c.jsxs("div",{className:"empty-result",children:[c.jsx(pa,{size:24}),c.jsx("h3",{children:"No AI findings available"}),c.jsx("p",{children:n?"A compatible model and its required input sequences are needed for mask overlays and measured tumor volumes.":"Predictions, localization and measurements appear only after verified model inference."})]})})]}),c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(xp,{size:16}),c.jsx("h2",{children:"Conclusion"})]}),c.jsxs("div",{className:"panel-body",children:[c.jsx("p",{className:"conclusion",children:((l=e==null?void 0:e.metadata_json)==null?void 0:l.conclusion)||"No completed analysis is available."}),!!((u=e==null?void 0:e.warnings)!=null&&u.length)&&c.jsxs("details",{className:"limitations",children:[c.jsxs("summary",{children:["Limitations & processing notes (",e.warnings.length,")"]}),e.warnings.map((h,f)=>c.jsx("p",{children:h},f))]}),c.jsx(Cc,{}),c.jsx(fT,{study:t})]})]})]})}function ny({kind:t,initialStudyId:e,onBack:n}){const i=Q_(t,e),{study:r}=i,s=yr(),[a,o]=O.useState(1),[l,u]=O.useState(0),[h,f]=O.useState(.65),[p,x]=O.useState("overlay"),_=O.useRef(null),[y,m]=O.useState({x:0,y:0}),d=O.useRef(null),g=r==null?void 0:r.result,v=(g==null?void 0:g.assets)||{},S=(r==null?void 0:r.status)==="COMPLETED"&&!!v.original,R=t==="chest_xray"?"Chest X-ray analysis":"X-ray fracture analysis",w=t==="chest_xray"?ou:au,T=M=>`/api/examinations/${r.id}/assets/${M}`,P=()=>{o(1),u(0),m({x:0,y:0})};return c.jsxs("div",{className:"workstation",children:[c.jsxs("header",{className:"module-header",children:[c.jsx("button",{className:"icon-btn","aria-label":"Back to dashboard",onClick:n||(()=>s("/")),children:c.jsx(V_,{size:19})}),c.jsxs("div",{children:[c.jsxs("div",{className:"eyebrow",children:["IMAGING WORKSPACE / ",t==="fracture"?"EXTREMITY":"CHEST"]}),c.jsx("h1",{children:R}),c.jsx("p",{children:t==="chest_xray"?"Pathology scores & model attention from a single radiograph":"Pediatric wrist radiographs · Trained YOLOv7 localization"})]}),c.jsxs("div",{className:"module-actions",children:[S&&c.jsxs("span",{className:"badge success",children:[c.jsx(Rc,{size:13}),"Image validated"]}),r&&!i.busy&&c.jsxs("button",{className:"btn",onClick:()=>{i.reset(),P()},children:[c.jsx(vp,{size:15}),"New study"]}),S&&c.jsxs("button",{className:"btn",onClick:()=>i.run({run_model:!0}),children:[c.jsx(Vr,{size:15}),"Run AI again"]})]})]}),c.jsx("nav",{className:"workflow",children:["Upload image","Validate & preprocess","Check AI model","Review & report"].map((M,E)=>c.jsxs(qs.Fragment,{children:[c.jsxs("div",{className:(S?3:i.busy?1:0)===E?"current":S?"complete":"",children:[c.jsx("span",{children:E+1}),M]}),E<3&&c.jsx(G_,{size:13})]},M))}),c.jsxs("div",{className:"workspace-body",children:[i.error&&c.jsx("div",{role:"alert",className:"error-box",children:i.error}),(r==null?void 0:r.options.synthetic_test)&&c.jsx("div",{className:"test-banner",children:"RESEARCH / TEST STUDY · Verification input, not a clinical examination."}),((r==null?void 0:r.options.demo_mode)||(r==null?void 0:r.options.legacy_import))&&c.jsx("div",{className:"error-box",children:"LEGACY DEMO — simulated findings are disabled. Upload source files to analyze a new study."}),r&&c.jsxs("div",{className:"study-context",children:[c.jsx("strong",{children:r.patient_name}),c.jsx("span",{children:r.patient_code}),c.jsxs("span",{children:["Study ",r.id.slice(0,8).toUpperCase()]}),c.jsxs("span",{children:["Uploaded ",new Date(r.created_at).toLocaleString()]})]}),!r&&!i.loading&&c.jsxs("div",{className:"upload-layout",children:[c.jsx(ey,{uploading:i.uploading,progress:i.progress,onUpload:i.upload,onCancel:i.cancel}),c.jsxs("aside",{className:"panel import-guide",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(w,{size:17}),c.jsx("h2",{children:"Radiograph workflow"})]}),c.jsxs("div",{className:"panel-body",children:[c.jsx("h3",{children:"Inspect the image. Review the evidence."}),c.jsxs("p",{children:["Upload one ",t==="fracture"?"extremity":"frontal chest"," radiograph. The application validates the image and prepares it for viewing before checking model availability."]}),c.jsxs("ol",{children:[c.jsxs("li",{children:[c.jsx("b",{children:"Original image"}),c.jsx("span",{children:"Zoom, pan, rotate and open fullscreen."})]}),c.jsxs("li",{children:[c.jsx("b",{children:"Verified inference"}),c.jsx("span",{children:t==="chest_xray"?"Actual classifier scores and Grad-CAM when supported.":"Actual detector boxes and scores when supported."})]}),c.jsxs("li",{children:[c.jsx("b",{children:"Structured report"}),c.jsx("span",{children:"Patient, source image, model provenance, available findings and limitations."})]})]}),c.jsxs("div",{className:"neutral-note",children:[c.jsx(Vr,{size:18}),"Missing checkpoints appear as MODEL UNAVAILABLE."]}),c.jsx(Cc,{})]})]})]}),(i.loading||i.busy)&&c.jsxs("section",{className:"panel processing-panel",role:"status",children:[c.jsx(X_,{size:28,className:"spin"}),c.jsx("h2",{children:(r==null?void 0:r.stage)||"Opening study"}),c.jsx("p",{children:"Local image validation and processing in progress."}),r&&c.jsx("button",{className:"btn",onClick:i.cancel,children:"Cancel processing"})]}),r&&["FAILED","CANCELLED"].includes(r.status)&&c.jsxs("section",{className:"panel panel-body",children:[c.jsx("h2",{children:r.stage}),c.jsx("p",{className:"error-box",children:r.error||"This job was cancelled."}),c.jsx("button",{className:"btn primary",onClick:i.reset,children:"Choose another image"})]}),S&&c.jsxs("div",{className:"analysis-layout",children:[c.jsxs("div",{className:"imaging-column",children:[c.jsxs("div",{className:"radiograph-grid",children:[c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(w,{size:16}),c.jsx("h2",{children:"Original X-ray"})]}),c.jsx("div",{className:"radiograph-stage",ref:_,onPointerDown:M=>{M.currentTarget.setPointerCapture(M.pointerId),d.current={x:M.clientX,y:M.clientY}},onPointerMove:M=>{if(M.buttons===1&&d.current){const E=M.clientX-d.current.x,C=M.clientY-d.current.y;m(H=>({x:H.x+E,y:H.y+C})),d.current={x:M.clientX,y:M.clientY}}},onPointerUp:()=>{d.current=null},children:c.jsx("img",{src:T("original"),alt:`Original ${t==="chest_xray"?"chest":"extremity"} radiograph`,draggable:!1,style:{transform:`translate(${y.x}px,${y.y}px) scale(${a}) rotate(${l}deg)`}})}),c.jsxs("div",{className:"volume-toolbar",children:[c.jsxs("span",{className:"muted",children:[g==null?void 0:g.metadata_json.width," × ",g==null?void 0:g.metadata_json.height," px"]}),c.jsxs("div",{className:"button-row",children:[c.jsx("button",{className:"icon-btn",title:"Zoom out X-ray",onClick:()=>o(Math.max(.5,a-.25)),children:c.jsx(J_,{size:15})}),c.jsxs("span",{className:"mono",children:[Math.round(a*100),"%"]}),c.jsx("button",{className:"icon-btn",title:"Zoom in X-ray",onClick:()=>o(Math.min(4,a+.25)),children:c.jsx(Z_,{size:15})}),c.jsx("button",{className:"icon-btn",title:"Rotate X-ray",onClick:()=>u(l+90),children:c.jsx($_,{size:15})}),c.jsx("button",{className:"icon-btn",title:"Reset X-ray",onClick:P,children:c.jsx(_p,{size:15})}),c.jsx("button",{className:"icon-btn",title:"Fullscreen X-ray",onClick:()=>{var M;return(M=_.current)==null?void 0:M.requestFullscreen().catch(()=>i.setError("Fullscreen unavailable"))},children:c.jsx(q_,{size:15})})]})]})]}),c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(ql,{size:16}),c.jsx("h2",{children:t==="chest_xray"?"Model attention / Grad-CAM":"Model localization"})]}),c.jsx("div",{className:"radiograph-stage",children:g!=null&&g.inference_executed&&(v.heatmap||v.overlay)?c.jsxs("div",{className:"overlay-image",children:[c.jsx("img",{src:T(p==="heatmap"&&v.heatmap?"heatmap":"original"),alt:p==="heatmap"?"Grad-CAM attention":"Radiograph base"}),p==="overlay"&&c.jsx("img",{className:"overlay-layer",src:T(v.heatmap?"heatmap":"overlay"),alt:"Model output overlay",style:{opacity:h}})]}):c.jsxs("div",{className:"empty-result",children:[c.jsx(Vr,{size:30}),c.jsx("h3",{children:g!=null&&g.inference_executed?"No localization output":"MODEL UNAVAILABLE"}),c.jsx("p",{children:t==="chest_xray"?"Grad-CAM appears only when generated from the model’s inference gradients.":"Bounding boxes appear only when returned by a verified detection model."})]})}),c.jsxs("div",{className:"volume-controls",children:[c.jsx("div",{className:"button-row",children:(t==="chest_xray"?["original","heatmap","overlay"]:["original","overlay"]).map(M=>c.jsx("button",{className:`btn ${p===M?"active":""}`,disabled:M!=="original"&&!v[M],onClick:()=>x(M),children:M==="heatmap"?"Grad-CAM":M},M))}),c.jsxs("label",{className:"range-label",children:["Opacity",c.jsx("input",{"aria-label":"X-ray overlay opacity",type:"range",min:"0",max:"1",step:".05",disabled:!v.overlay,value:h,onChange:M=>f(Number(M.target.value))})]})]})]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-title",children:c.jsx("h2",{children:"Image & model context"})}),c.jsxs("div",{className:"panel-body",children:[c.jsxs("div",{className:"metric-strip",children:[c.jsxs("div",{children:[c.jsx("span",{children:"Source format"}),c.jsx("strong",{children:g==null?void 0:g.metadata_json.format})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Input files"}),c.jsx("strong",{children:r.files.length})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Model inference"}),c.jsx("strong",{children:g!=null&&g.inference_executed?"Completed":"Unavailable"})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Heatmap target"}),c.jsx("strong",{children:(g==null?void 0:g.metadata_json.gradcam_class)||"Not available"})]})]}),c.jsx("p",{className:"muted",children:t==="chest_xray"?"Grad-CAM is an attention visualization, not a segmentation mask. Classifier scores do not supply lesion dimensions or lung involvement percentages.":"Detector boxes localize model findings. No fracture type, lesion length or displacement is inferred from a box alone."})]})]}),c.jsx(Cc,{})]}),c.jsx(ty,{study:r})]})]})]})}const pT=t=>c.jsx(ny,{kind:"chest_xray",...t}),mT=t=>c.jsx(ny,{kind:"fracture",...t}),Pc=["axial","coronal","sagittal"],Do={axial:[0,1,2],coronal:[0,2,1],sagittal:[1,2,0]};function gT(t,e,n){const[i,r,s]=Do[t];return{x:(e[i]+.5)/n[i],y:1-(e[r]+.5)/n[r],index:e[s],count:n[s]}}function xT(t,e,n,i,r){const s=[...i],[a,o]=Do[t];return s[a]=Math.max(0,Math.min(r[a]-1,Math.floor(e*r[a]))),s[o]=Math.max(0,Math.min(r[o]-1,Math.floor((1-n)*r[o]))),s}function Pg(t,e,n,i,r,s,a,o){return`/api/examinations/${t}/mri/slice?`+new URLSearchParams({modality:e,plane:n,index:String(i),overlay:String(r==="overlay"),mode:r==="mask"?"mask":"mri",opacity:String(s),window:String(a),level:String(o)})}function Ng(t,e,n,i=[]){var a,o;const r=t.map(l=>Math.floor(l/2));if(Array.isArray(n)&&n.length===3&&n.every(Number.isFinite))for(const l of[0,1,2]){const u=(a=e==null?void 0:e[l])==null?void 0:a[l],h=(o=e==null?void 0:e[l])==null?void 0:o[3];typeof u=="number"&&Number.isFinite(u)&&u>0&&typeof h=="number"&&Number.isFinite(h)&&(r[l]=Math.max(0,Math.min(t[l]-1,Math.round((n[l]-h)/u))))}const s=r[2];return r[2]=i.reduce((l,u)=>!Number.isInteger(u)||u<0||u>=t[2]?l:l===void 0||Math.abs(u-s)<Math.abs(l-s)?u:l,void 0)??s,r}function vT({plane:t,shape:e,spacing:n,cursor:i,setCursor:r,url:s,crosshair:a}){const[o,l]=O.useState(!1),[u,h,f]=Do[t],p=gT(t,i,e),x=e[u]*n[u]/(e[h]*n[h]),_=t==="axial"?["A","P","L","R"]:t==="coronal"?["S","I","L","R"]:["S","I","P","A"],y=m=>{const d=m.currentTarget.getBoundingClientRect();r(xT(t,(m.clientX-d.left)/d.width,(m.clientY-d.top)/d.height,i,e))};return c.jsxs("section",{className:`slice-view ${t}`,"aria-label":`${t} viewer`,children:[c.jsxs("div",{className:"slice-heading",children:[c.jsx("strong",{children:t}),c.jsx("span",{children:"RAS"})]}),c.jsxs("div",{className:"slice-stage",onWheel:m=>{const d=[...i];d[f]=Math.min(e[f]-1,Math.max(0,i[f]+Math.sign(m.deltaY))),r(d)},children:[c.jsxs("div",{className:"slice-image",style:{aspectRatio:x,width:`min(100%, ${236*x}px)`,maxHeight:"236px"},onPointerDown:m=>{m.currentTarget.setPointerCapture(m.pointerId),y(m)},onPointerMove:m=>{m.buttons===1&&y(m)},children:[c.jsx("img",{src:s,alt:`${t} MRI slice ${p.index+1}`,draggable:!1,onLoad:()=>l(!1),onError:()=>l(!0)}),a&&c.jsxs("div",{className:"crosshairs",children:[c.jsx("i",{className:"cross-v",style:{left:`${p.x*100}%`}}),c.jsx("i",{className:"cross-h",style:{top:`${p.y*100}%`}})]})]}),o&&c.jsx("div",{className:"slice-error",children:"Slice unavailable"}),c.jsx("span",{className:"orient top",children:_[0]}),c.jsx("span",{className:"orient bottom",children:_[1]}),c.jsx("span",{className:"orient left",children:_[2]}),c.jsx("span",{className:"orient right",children:_[3]})]}),c.jsxs("div",{className:"slice-controls",children:[c.jsxs("div",{className:"between",children:[c.jsxs("span",{children:["Slice ",c.jsx("b",{"data-testid":`${t}-position`,children:p.index+1})," / ",p.count]}),c.jsxs("span",{className:"muted",children:[n[f].toFixed(2)," / step"]})]}),c.jsx("input",{"aria-label":`${t} slice`,type:"range",min:"0",max:p.count-1,value:p.index,onChange:m=>{const d=[...i];d[f]=Number(m.target.value),r(d)}})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yp="168",or={ROTATE:0,DOLLY:1,PAN:2},Os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_T=0,Lg=1,yT=2,iy=1,ST=2,_i=3,fr=0,gn=1,Yn=2,lr=0,Gs=1,Dg=2,Ig=3,Ug=4,ET=5,Lr=100,MT=101,wT=102,bT=103,TT=104,AT=200,RT=201,CT=202,PT=203,Nh=204,Lh=205,NT=206,LT=207,DT=208,IT=209,UT=210,OT=211,FT=212,kT=213,BT=214,jT=0,zT=1,HT=2,Nc=3,VT=4,GT=5,WT=6,XT=7,ry=0,qT=1,$T=2,cr=0,YT=1,KT=2,ZT=3,JT=4,QT=5,eA=6,tA=7,sy=300,na=301,ia=302,Dh=303,Ih=304,lu=306,Uh=1e3,kr=1001,Oh=1002,Un=1003,nA=1004,il=1005,Kn=1006,Ju=1007,Br=1008,Ni=1009,ay=1010,oy=1011,Eo=1012,Sp=1013,Jr=1014,wi=1015,Io=1016,Ep=1017,Mp=1018,ra=1020,ly=35902,cy=1021,uy=1022,Jn=1023,dy=1024,hy=1025,Ws=1026,sa=1027,fy=1028,wp=1029,py=1030,bp=1031,Tp=1033,$l=33776,Yl=33777,Kl=33778,Zl=33779,Fh=35840,kh=35841,Bh=35842,jh=35843,zh=36196,Hh=37492,Vh=37496,Gh=37808,Wh=37809,Xh=37810,qh=37811,$h=37812,Yh=37813,Kh=37814,Zh=37815,Jh=37816,Qh=37817,ef=37818,tf=37819,nf=37820,rf=37821,Jl=36492,sf=36494,af=36495,my=36283,of=36284,lf=36285,cf=36286,iA=3200,rA=3201,gy=0,sA=1,$i="",qn="srgb",Sr="srgb-linear",Ap="display-p3",cu="display-p3-linear",Lc="linear",ct="srgb",Dc="rec709",Ic="p3",os=7680,Og=519,aA=512,oA=513,lA=514,xy=515,cA=516,uA=517,dA=518,hA=519,Fg=35044,kg="300 es",bi=2e3,Uc=2001;class is{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ja=Math.PI/180,uf=180/Math.PI;function Uo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[t&255]+qt[t>>8&255]+qt[t>>16&255]+qt[t>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[n&63|128]+qt[n>>8&255]+"-"+qt[n>>16&255]+qt[n>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function tn(t,e,n){return Math.max(e,Math.min(n,t))}function fA(t,e){return(t%e+e)%e}function Qu(t,e,n){return(1-n)*t+n*e}function Ca(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function on(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const pA={DEG2RAD:Ja};class ke{constructor(e=0,n=0){ke.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(e,n,i,r,s,a,o,l,u){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],h=i[4],f=i[7],p=i[2],x=i[5],_=i[8],y=r[0],m=r[3],d=r[6],g=r[1],v=r[4],S=r[7],R=r[2],w=r[5],T=r[8];return s[0]=a*y+o*g+l*R,s[3]=a*m+o*v+l*w,s[6]=a*d+o*S+l*T,s[1]=u*y+h*g+f*R,s[4]=u*m+h*v+f*w,s[7]=u*d+h*S+f*T,s[2]=p*y+x*g+_*R,s[5]=p*m+x*v+_*w,s[8]=p*d+x*S+_*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return n*a*h-n*o*u-i*s*h+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],f=h*a-o*u,p=o*l-h*s,x=u*s-a*l,_=n*f+i*p+r*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=f*y,e[1]=(r*u-h*i)*y,e[2]=(o*i-r*a)*y,e[3]=p*y,e[4]=(h*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=x*y,e[7]=(i*l-u*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ed.makeScale(e,n)),this}rotate(e){return this.premultiply(ed.makeRotation(-e)),this}translate(e,n){return this.premultiply(ed.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ed=new He;function vy(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Mo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function mA(){const t=Mo("canvas");return t.style.display="block",t}const Bg={};function Qa(t){t in Bg||(Bg[t]=!0,console.warn(t))}function gA(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const jg=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zg=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pa={[Sr]:{transfer:Lc,primaries:Dc,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t,fromReference:t=>t},[qn]:{transfer:ct,primaries:Dc,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[cu]:{transfer:Lc,primaries:Ic,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.applyMatrix3(zg),fromReference:t=>t.applyMatrix3(jg)},[Ap]:{transfer:ct,primaries:Ic,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.convertSRGBToLinear().applyMatrix3(zg),fromReference:t=>t.applyMatrix3(jg).convertLinearToSRGB()}},xA=new Set([Sr,cu]),it={enabled:!0,_workingColorSpace:Sr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!xA.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=Pa[e].toReference,r=Pa[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Pa[t].primaries},getTransfer:function(t){return t===$i?Lc:Pa[t].transfer},getLuminanceCoefficients:function(t,e=this._workingColorSpace){return t.fromArray(Pa[e].luminanceCoefficients)}};function Xs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function td(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ls;class vA{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=Mo("canvas")),ls.width=e.width,ls.height=e.height;const i=ls.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ls}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Mo("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xs(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xs(n[i]/255)*255):n[i]=Xs(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _A=0;class _y{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_A++}),this.uuid=Uo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nd(r[a].image)):s.push(nd(r[a]))}else s=nd(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function nd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?vA.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yA=0;class rn extends is{constructor(e=rn.DEFAULT_IMAGE,n=rn.DEFAULT_MAPPING,i=kr,r=kr,s=Kn,a=Br,o=Jn,l=Ni,u=rn.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yA++}),this.uuid=Uo(),this.name="",this.source=new _y(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uh:e.x=e.x-Math.floor(e.x);break;case kr:e.x=e.x<0?0:1;break;case Oh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uh:e.y=e.y-Math.floor(e.y);break;case kr:e.y=e.y<0?0:1;break;case Oh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=sy;rn.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,n=0,i=0,r=1){Pt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],h=l[4],f=l[8],p=l[1],x=l[5],_=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(u+x+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(u+1)/2,S=(x+1)/2,R=(d+1)/2,w=(h+p)/4,T=(f+y)/4,P=(_+m)/4;return v>S&&v>R?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=w/i,s=T/i):S>R?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=P/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=T/s,r=P/s),this.set(i,r,s,n),this}let g=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(p-h)*(p-h));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(f-y)/g,this.z=(p-h)/g,this.w=Math.acos((u+x+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class SA extends is{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new rn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new _y(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends SA{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class yy extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class EA extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],h=i[r+2],f=i[r+3];const p=s[a+0],x=s[a+1],_=s[a+2],y=s[a+3];if(o===0){e[n+0]=l,e[n+1]=u,e[n+2]=h,e[n+3]=f;return}if(o===1){e[n+0]=p,e[n+1]=x,e[n+2]=_,e[n+3]=y;return}if(f!==y||l!==p||u!==x||h!==_){let m=1-o;const d=l*p+u*x+h*_+f*y,g=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const R=Math.sqrt(v),w=Math.atan2(R,d*g);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}const S=o*g;if(l=l*m+p*S,u=u*m+x*S,h=h*m+_*S,f=f*m+y*S,m===1-o){const R=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=R,u*=R,h*=R,f*=R}}e[n]=l,e[n+1]=u,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],h=i[r+3],f=s[a],p=s[a+1],x=s[a+2],_=s[a+3];return e[n]=o*_+h*f+l*x-u*p,e[n+1]=l*_+h*p+u*f-o*x,e[n+2]=u*_+h*x+o*p-l*f,e[n+3]=h*_-o*f-l*p-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(r/2),f=o(s/2),p=l(i/2),x=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=p*h*f+u*x*_,this._y=u*x*f-p*h*_,this._z=u*h*_+p*x*f,this._w=u*h*f-p*x*_;break;case"YXZ":this._x=p*h*f+u*x*_,this._y=u*x*f-p*h*_,this._z=u*h*_-p*x*f,this._w=u*h*f+p*x*_;break;case"ZXY":this._x=p*h*f-u*x*_,this._y=u*x*f+p*h*_,this._z=u*h*_+p*x*f,this._w=u*h*f-p*x*_;break;case"ZYX":this._x=p*h*f-u*x*_,this._y=u*x*f+p*h*_,this._z=u*h*_-p*x*f,this._w=u*h*f+p*x*_;break;case"YZX":this._x=p*h*f+u*x*_,this._y=u*x*f+p*h*_,this._z=u*h*_-p*x*f,this._w=u*h*f-p*x*_;break;case"XZY":this._x=p*h*f-u*x*_,this._y=u*x*f-p*h*_,this._z=u*h*_+p*x*f,this._w=u*h*f+p*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],h=n[6],f=n[10],p=i+o+f;if(p>0){const x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(s-u)*x,this._z=(a-r)*x}else if(i>o&&i>f){const x=2*Math.sqrt(1+i-o-f);this._w=(h-l)/x,this._x=.25*x,this._y=(r+a)/x,this._z=(s+u)/x}else if(o>f){const x=2*Math.sqrt(1+o-i-f);this._w=(s-u)/x,this._x=(r+a)/x,this._y=.25*x,this._z=(l+h)/x}else{const x=2*Math.sqrt(1+f-i-o);this._w=(a-r)/x,this._x=(s+u)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,h=n._w;return this._x=i*h+a*o+r*u-s*l,this._y=r*h+a*l+s*o-i*u,this._z=s*h+a*u+i*l-r*o,this._w=a*h-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const x=1-n;return this._w=x*a+n*this._w,this._x=x*i+n*this._x,this._y=x*r+n*this._y,this._z=x*s+n*this._z,this.normalize(),this}const u=Math.sqrt(l),h=Math.atan2(u,o),f=Math.sin((1-n)*h)/u,p=Math.sin(n*h)/u;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,n=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Hg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Hg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),h=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*u+a*f-o*h,this.y=i+l*h+o*u-s*f,this.z=r+l*f+s*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const id=new z,Hg=new es;class Oo{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Hn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Hn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Hn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(s,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),sl.subVectors(this.max,Na),cs.subVectors(e.a,Na),us.subVectors(e.b,Na),ds.subVectors(e.c,Na),Oi.subVectors(us,cs),Fi.subVectors(ds,us),Mr.subVectors(cs,ds);let n=[0,-Oi.z,Oi.y,0,-Fi.z,Fi.y,0,-Mr.z,Mr.y,Oi.z,0,-Oi.x,Fi.z,0,-Fi.x,Mr.z,0,-Mr.x,-Oi.y,Oi.x,0,-Fi.y,Fi.x,0,-Mr.y,Mr.x,0];return!rd(n,cs,us,ds,sl)||(n=[1,0,0,0,1,0,0,0,1],!rd(n,cs,us,ds,sl))?!1:(al.crossVectors(Oi,Fi),n=[al.x,al.y,al.z],rd(n,cs,us,ds,sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pi=[new z,new z,new z,new z,new z,new z,new z,new z],Hn=new z,rl=new Oo,cs=new z,us=new z,ds=new z,Oi=new z,Fi=new z,Mr=new z,Na=new z,sl=new z,al=new z,wr=new z;function rd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){wr.fromArray(t,s);const o=r.x*Math.abs(wr.x)+r.y*Math.abs(wr.y)+r.z*Math.abs(wr.z),l=e.dot(wr),u=n.dot(wr),h=i.dot(wr);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}const MA=new Oo,La=new z,sd=new z;class uu{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):MA.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);const n=La.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(La,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(sd)),this.expandByPoint(La.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new z,ad=new z,ol=new z,ki=new z,od=new z,ll=new z,ld=new z;class Rp{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=mi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,n),mi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ad.copy(e).add(n).multiplyScalar(.5),ol.copy(n).sub(e).normalize(),ki.copy(this.origin).sub(ad);const s=e.distanceTo(n)*.5,a=-this.direction.dot(ol),o=ki.dot(this.direction),l=-ki.dot(ol),u=ki.lengthSq(),h=Math.abs(1-a*a);let f,p,x,_;if(h>0)if(f=a*l-o,p=a*o-l,_=s*h,f>=0)if(p>=-_)if(p<=_){const y=1/h;f*=y,p*=y,x=f*(f+a*p+2*o)+p*(a*f+p+2*l)+u}else p=s,f=Math.max(0,-(a*p+o)),x=-f*f+p*(p+2*l)+u;else p=-s,f=Math.max(0,-(a*p+o)),x=-f*f+p*(p+2*l)+u;else p<=-_?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),x=-f*f+p*(p+2*l)+u):p<=_?(f=0,p=Math.min(Math.max(-s,-l),s),x=p*(p+2*l)+u):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),x=-f*f+p*(p+2*l)+u);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),x=-f*f+p*(p+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ad).addScaledVector(ol,p),x}intersectSphere(e,n){mi.subVectors(e.center,this.origin);const i=mi.dot(this.direction),r=mi.dot(mi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,r=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,r=(e.min.x-p.x)*u),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,n,i,r,s){od.subVectors(n,e),ll.subVectors(i,e),ld.crossVectors(od,ll);let a=this.direction.dot(ld),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,e);const l=o*this.direction.dot(ll.crossVectors(ki,ll));if(l<0)return null;const u=o*this.direction.dot(od.cross(ki));if(u<0||l+u>a)return null;const h=-o*ki.dot(ld);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,n,i,r,s,a,o,l,u,h,f,p,x,_,y,m){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,h,f,p,x,_,y,m)}set(e,n,i,r,s,a,o,l,u,h,f,p,x,_,y,m){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=h,d[10]=f,d[14]=p,d[3]=x,d[7]=_,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),s=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const p=a*h,x=a*f,_=o*h,y=o*f;n[0]=l*h,n[4]=-l*f,n[8]=u,n[1]=x+_*u,n[5]=p-y*u,n[9]=-o*l,n[2]=y-p*u,n[6]=_+x*u,n[10]=a*l}else if(e.order==="YXZ"){const p=l*h,x=l*f,_=u*h,y=u*f;n[0]=p+y*o,n[4]=_*o-x,n[8]=a*u,n[1]=a*f,n[5]=a*h,n[9]=-o,n[2]=x*o-_,n[6]=y+p*o,n[10]=a*l}else if(e.order==="ZXY"){const p=l*h,x=l*f,_=u*h,y=u*f;n[0]=p-y*o,n[4]=-a*f,n[8]=_+x*o,n[1]=x+_*o,n[5]=a*h,n[9]=y-p*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const p=a*h,x=a*f,_=o*h,y=o*f;n[0]=l*h,n[4]=_*u-x,n[8]=p*u+y,n[1]=l*f,n[5]=y*u+p,n[9]=x*u-_,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const p=a*l,x=a*u,_=o*l,y=o*u;n[0]=l*h,n[4]=y-p*f,n[8]=_*f+x,n[1]=f,n[5]=a*h,n[9]=-o*h,n[2]=-u*h,n[6]=x*f+_,n[10]=p-y*f}else if(e.order==="XZY"){const p=a*l,x=a*u,_=o*l,y=o*u;n[0]=l*h,n[4]=-f,n[8]=u*h,n[1]=p*f+y,n[5]=a*h,n[9]=x*f-_,n[2]=_*f-x,n[6]=o*h,n[10]=y*f+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wA,e,bA)}lookAt(e,n,i){const r=this.elements;return _n.subVectors(e,n),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Bi.crossVectors(i,_n),Bi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Bi.crossVectors(i,_n)),Bi.normalize(),cl.crossVectors(_n,Bi),r[0]=Bi.x,r[4]=cl.x,r[8]=_n.x,r[1]=Bi.y,r[5]=cl.y,r[9]=_n.y,r[2]=Bi.z,r[6]=cl.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],h=i[1],f=i[5],p=i[9],x=i[13],_=i[2],y=i[6],m=i[10],d=i[14],g=i[3],v=i[7],S=i[11],R=i[15],w=r[0],T=r[4],P=r[8],M=r[12],E=r[1],C=r[5],H=r[9],B=r[13],X=r[2],K=r[6],q=r[10],Y=r[14],I=r[3],Z=r[7],J=r[11],ae=r[15];return s[0]=a*w+o*E+l*X+u*I,s[4]=a*T+o*C+l*K+u*Z,s[8]=a*P+o*H+l*q+u*J,s[12]=a*M+o*B+l*Y+u*ae,s[1]=h*w+f*E+p*X+x*I,s[5]=h*T+f*C+p*K+x*Z,s[9]=h*P+f*H+p*q+x*J,s[13]=h*M+f*B+p*Y+x*ae,s[2]=_*w+y*E+m*X+d*I,s[6]=_*T+y*C+m*K+d*Z,s[10]=_*P+y*H+m*q+d*J,s[14]=_*M+y*B+m*Y+d*ae,s[3]=g*w+v*E+S*X+R*I,s[7]=g*T+v*C+S*K+R*Z,s[11]=g*P+v*H+S*q+R*J,s[15]=g*M+v*B+S*Y+R*ae,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],f=e[6],p=e[10],x=e[14],_=e[3],y=e[7],m=e[11],d=e[15];return _*(+s*l*f-r*u*f-s*o*p+i*u*p+r*o*x-i*l*x)+y*(+n*l*x-n*u*p+s*a*p-r*a*x+r*u*h-s*l*h)+m*(+n*u*f-n*o*x-s*a*f+i*a*x+s*o*h-i*u*h)+d*(-r*o*h-n*l*f+n*o*p+r*a*f-i*a*p+i*l*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],f=e[9],p=e[10],x=e[11],_=e[12],y=e[13],m=e[14],d=e[15],g=f*m*u-y*p*u+y*l*x-o*m*x-f*l*d+o*p*d,v=_*p*u-h*m*u-_*l*x+a*m*x+h*l*d-a*p*d,S=h*y*u-_*f*u+_*o*x-a*y*x-h*o*d+a*f*d,R=_*f*l-h*y*l-_*o*p+a*y*p+h*o*m-a*f*m,w=n*g+i*v+r*S+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=g*T,e[1]=(y*p*s-f*m*s-y*r*x+i*m*x+f*r*d-i*p*d)*T,e[2]=(o*m*s-y*l*s+y*r*u-i*m*u-o*r*d+i*l*d)*T,e[3]=(f*l*s-o*p*s-f*r*u+i*p*u+o*r*x-i*l*x)*T,e[4]=v*T,e[5]=(h*m*s-_*p*s+_*r*x-n*m*x-h*r*d+n*p*d)*T,e[6]=(_*l*s-a*m*s-_*r*u+n*m*u+a*r*d-n*l*d)*T,e[7]=(a*p*s-h*l*s+h*r*u-n*p*u-a*r*x+n*l*x)*T,e[8]=S*T,e[9]=(_*f*s-h*y*s-_*i*x+n*y*x+h*i*d-n*f*d)*T,e[10]=(a*y*s-_*o*s+_*i*u-n*y*u-a*i*d+n*o*d)*T,e[11]=(h*o*s-a*f*s-h*i*u+n*f*u+a*i*x-n*o*x)*T,e[12]=R*T,e[13]=(h*y*r-_*f*r+_*i*p-n*y*p-h*i*m+n*f*m)*T,e[14]=(_*o*r-a*y*r-_*i*l+n*y*l+a*i*m-n*o*m)*T,e[15]=(a*f*r-h*o*r+h*i*l-n*f*l-a*i*p+n*o*p)*T,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,h=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,h*o+i,h*l-r*a,0,u*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,h=a+a,f=o+o,p=s*u,x=s*h,_=s*f,y=a*h,m=a*f,d=o*f,g=l*u,v=l*h,S=l*f,R=i.x,w=i.y,T=i.z;return r[0]=(1-(y+d))*R,r[1]=(x+S)*R,r[2]=(_-v)*R,r[3]=0,r[4]=(x-S)*w,r[5]=(1-(p+d))*w,r[6]=(m+g)*w,r[7]=0,r[8]=(_+v)*T,r[9]=(m-g)*T,r[10]=(1-(p+y))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=hs.set(r[0],r[1],r[2]).length();const a=hs.set(r[4],r[5],r[6]).length(),o=hs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);const u=1/s,h=1/a,f=1/o;return Vn.elements[0]*=u,Vn.elements[1]*=u,Vn.elements[2]*=u,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,n.setFromRotationMatrix(Vn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=bi){const l=this.elements,u=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),p=(i+r)/(i-r);let x,_;if(o===bi)x=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Uc)x=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=bi){const l=this.elements,u=1/(n-e),h=1/(i-r),f=1/(a-s),p=(n+e)*u,x=(i+r)*h;let _,y;if(o===bi)_=(a+s)*f,y=-2*f;else if(o===Uc)_=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const hs=new z,Vn=new St,wA=new z(0,0,0),bA=new z(1,1,1),Bi=new z,cl=new z,_n=new z,Vg=new St,Gg=new es;class hi{constructor(e=0,n=0,i=0,r=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],h=r[9],f=r[2],p=r[6],x=r[10];switch(n){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(tn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Vg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Gg.setFromEuler(this),this.setFromQuaternion(Gg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Sy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let TA=0;const Wg=new z,fs=new es,gi=new St,ul=new z,Da=new z,AA=new z,RA=new es,Xg=new z(1,0,0),qg=new z(0,1,0),$g=new z(0,0,1),Yg={type:"added"},CA={type:"removed"},ps={type:"childadded",child:null},cd={type:"childremoved",child:null};class Ht extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:TA++}),this.uuid=Uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new z,n=new hi,i=new es,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new He}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return fs.setFromAxisAngle(e,n),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,n){return fs.setFromAxisAngle(e,n),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Xg,e)}rotateY(e){return this.rotateOnAxis(qg,e)}rotateZ(e){return this.rotateOnAxis($g,e)}translateOnAxis(e,n){return Wg.copy(e).applyQuaternion(this.quaternion),this.position.add(Wg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Xg,e)}translateY(e){return this.translateOnAxis(qg,e)}translateZ(e){return this.translateOnAxis($g,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ul.copy(e):ul.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Da,ul,this.up):gi.lookAt(ul,Da,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(gi),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yg),ps.child=e,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(CA),cd.child=e,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yg),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,AA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,RA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),x=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const u in o){const h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ht.DEFAULT_UP=new z(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new z,xi=new z,ud=new z,vi=new z,ms=new z,gs=new z,Kg=new z,dd=new z,hd=new z,fd=new z;class Zn{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Gn.subVectors(e,n),r.cross(Gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Gn.subVectors(r,n),xi.subVectors(i,n),ud.subVectors(e,n);const a=Gn.dot(Gn),o=Gn.dot(xi),l=Gn.dot(ud),u=xi.dot(xi),h=xi.dot(ud),f=a*u-o*o;if(f===0)return s.set(0,0,0),null;const p=1/f,x=(u*l-o*h)*p,_=(a*h-o*l)*p;return s.set(1-x-_,_,x)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static isFrontFacing(e,n,i,r){return Gn.subVectors(i,n),xi.subVectors(e,n),Gn.cross(xi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Gn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Zn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Zn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ms.subVectors(r,i),gs.subVectors(s,i),dd.subVectors(e,i);const l=ms.dot(dd),u=gs.dot(dd);if(l<=0&&u<=0)return n.copy(i);hd.subVectors(e,r);const h=ms.dot(hd),f=gs.dot(hd);if(h>=0&&f<=h)return n.copy(r);const p=l*f-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(ms,a);fd.subVectors(e,s);const x=ms.dot(fd),_=gs.dot(fd);if(_>=0&&x<=_)return n.copy(s);const y=x*u-l*_;if(y<=0&&u>=0&&_<=0)return o=u/(u-_),n.copy(i).addScaledVector(gs,o);const m=h*_-x*f;if(m<=0&&f-h>=0&&x-_>=0)return Kg.subVectors(s,r),o=(f-h)/(f-h+(x-_)),n.copy(r).addScaledVector(Kg,o);const d=1/(m+y+p);return a=y*d,o=p*d,n.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ey={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},dl={h:0,s:0,l:0};function pd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ye{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=fA(e,1),n=tn(n,0,1),i=tn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=pd(a,s,e+1/3),this.g=pd(a,s,e),this.b=pd(a,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,n=qn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=qn){const i=Ey[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=td(e.r),this.g=td(e.g),this.b=td(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return it.fromWorkingColorSpace($t.copy(this),e),Math.round(tn($t.r*255,0,255))*65536+Math.round(tn($t.g*255,0,255))*256+Math.round(tn($t.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.fromWorkingColorSpace($t.copy(this),n);const i=$t.r,r=$t.g,s=$t.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const h=(o+a)/2;if(o===a)l=0,u=0;else{const f=a-o;switch(u=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,n=it.workingColorSpace){return it.fromWorkingColorSpace($t.copy(this),n),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=qn){it.fromWorkingColorSpace($t.copy(this),e);const n=$t.r,i=$t.g,r=$t.b;return e!==qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+n,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ji),e.getHSL(dl);const i=Qu(ji.h,dl.h,n),r=Qu(ji.s,dl.s,n),s=Qu(ji.l,dl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Ye;Ye.NAMES=Ey;let PA=0;class ma extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PA++}),this.uuid=Uo(),this.name="",this.type="Material",this.blending=Gs,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Lh,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Nc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Og,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==fr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nh&&(i.blendSrc=this.blendSrc),this.blendDst!==Lh&&(i.blendDst=this.blendDst),this.blendEquation!==Lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Og&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cp extends ma{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ry,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new z,hl=new ke;class di{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Fg,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Qa("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.applyMatrix3(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.applyMatrix4(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.applyNormalMatrix(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.transformDirection(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ca(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ca(n,this.array)),n}setX(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ca(n,this.array)),n}setY(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ca(n,this.array)),n}setZ(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ca(n,this.array)),n}setW(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fg&&(e.usage=this.usage),e}}class My extends di{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class wy extends di{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class wn extends di{constructor(e,n,i){super(new Float32Array(e),n,i)}}let NA=0;const Cn=new St,md=new Ht,xs=new z,yn=new Oo,Ia=new Oo,It=new z;class un extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NA++}),this.uuid=Uo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vy(e)?wy:My)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new He().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,n,i){return Cn.makeTranslation(e,n,i),this.applyMatrix4(Cn),this}scale(e,n,i){return Cn.makeScale(e,n,i),this.applyMatrix4(Cn),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new wn(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uu);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(yn.min,Ia.min),yn.expandByPoint(It),It.addVectors(yn.max,Ia.max),yn.expandByPoint(It)):(yn.expandByPoint(Ia.min),yn.expandByPoint(Ia.max))}yn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(It));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)It.fromBufferAttribute(o,u),l&&(xs.fromBufferAttribute(e,u),It.add(xs)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new z,l[P]=new z;const u=new z,h=new z,f=new z,p=new ke,x=new ke,_=new ke,y=new z,m=new z;function d(P,M,E){u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,E),p.fromBufferAttribute(s,P),x.fromBufferAttribute(s,M),_.fromBufferAttribute(s,E),h.sub(u),f.sub(u),x.sub(p),_.sub(p);const C=1/(x.x*_.y-_.x*x.y);isFinite(C)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(C),m.copy(f).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(C),o[P].add(y),o[M].add(y),o[E].add(y),l[P].add(m),l[M].add(m),l[E].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let P=0,M=g.length;P<M;++P){const E=g[P],C=E.start,H=E.count;for(let B=C,X=C+H;B<X;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const v=new z,S=new z,R=new z,w=new z;function T(P){R.fromBufferAttribute(r,P),w.copy(R);const M=o[P];v.copy(M),v.sub(R.multiplyScalar(R.dot(M))).normalize(),S.crossVectors(w,M);const C=S.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,M=g.length;P<M;++P){const E=g[P],C=E.start,H=E.count;for(let B=C,X=C+H;B<X;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new di(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,u=new z,h=new z,f=new z;if(e)for(let p=0,x=e.count;p<x;p+=3){const _=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),o.add(h),l.add(h),u.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let p=0,x=n.count;p<x;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),a.fromBufferAttribute(n,p+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)It.fromBufferAttribute(e,n),It.normalize(),e.setXYZ(n,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const u=o.array,h=o.itemSize,f=o.normalized,p=new u.constructor(l.length*h);let x=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*h;for(let d=0;d<h;d++)p[_++]=u[x++]}return new di(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new un,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let h=0,f=u.length;h<f;h++){const p=u[h],x=e(p,i);l.push(x)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let f=0,p=u.length;f<p;f++){const x=u[f];h.push(x.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const h=r[u];this.setAttribute(u,h.clone(n))}const s=e.morphAttributes;for(const u in s){const h=[],f=s[u];for(let p=0,x=f.length;p<x;p++)h.push(f[p].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,h=a.length;u<h;u++){const f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zg=new St,br=new Rp,fl=new uu,Jg=new z,vs=new z,_s=new z,ys=new z,gd=new z,pl=new z,ml=new ke,gl=new ke,xl=new ke,Qg=new z,ex=new z,tx=new z,vl=new z,_l=new z;class Qn extends Ht{constructor(e=new un,n=new Cp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){pl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const h=o[l],f=s[l];h!==0&&(gd.fromBufferAttribute(f,e),a?pl.addScaledVector(gd,h):pl.addScaledVector(gd.sub(n),h))}n.add(pl)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),br.copy(e.ray).recast(e.near),!(fl.containsPoint(br.origin)===!1&&(br.intersectSphere(fl,Jg)===null||br.origin.distanceToSquared(Jg)>(e.far-e.near)**2))&&(Zg.copy(s).invert(),br.copy(e.ray).applyMatrix4(Zg),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,br)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,p=s.groups,x=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=p.length;_<y;_++){const m=p[_],d=a[m.materialIndex],g=Math.max(m.start,x.start),v=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let S=g,R=v;S<R;S+=3){const w=o.getX(S),T=o.getX(S+1),P=o.getX(S+2);r=yl(this,d,e,i,u,h,f,w,T,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const _=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let m=_,d=y;m<d;m+=3){const g=o.getX(m),v=o.getX(m+1),S=o.getX(m+2);r=yl(this,a,e,i,u,h,f,g,v,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=p.length;_<y;_++){const m=p[_],d=a[m.materialIndex],g=Math.max(m.start,x.start),v=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let S=g,R=v;S<R;S+=3){const w=S,T=S+1,P=S+2;r=yl(this,d,e,i,u,h,f,w,T,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const _=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let m=_,d=y;m<d;m+=3){const g=m,v=m+1,S=m+2;r=yl(this,a,e,i,u,h,f,g,v,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function LA(t,e,n,i,r,s,a,o){let l;if(e.side===gn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===fr,o),l===null)return null;_l.copy(o),_l.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(_l);return u<n.near||u>n.far?null:{distance:u,point:_l.clone(),object:t}}function yl(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,vs),t.getVertexPosition(l,_s),t.getVertexPosition(u,ys);const h=LA(t,e,n,i,vs,_s,ys,vl);if(h){r&&(ml.fromBufferAttribute(r,o),gl.fromBufferAttribute(r,l),xl.fromBufferAttribute(r,u),h.uv=Zn.getInterpolation(vl,vs,_s,ys,ml,gl,xl,new ke)),s&&(ml.fromBufferAttribute(s,o),gl.fromBufferAttribute(s,l),xl.fromBufferAttribute(s,u),h.uv1=Zn.getInterpolation(vl,vs,_s,ys,ml,gl,xl,new ke)),a&&(Qg.fromBufferAttribute(a,o),ex.fromBufferAttribute(a,l),tx.fromBufferAttribute(a,u),h.normal=Zn.getInterpolation(vl,vs,_s,ys,Qg,ex,tx,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new z,materialIndex:0};Zn.getNormal(vs,_s,ys,f.normal),h.face=f}return h}class ga extends un{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],h=[],f=[];let p=0,x=0;_("z","y","x",-1,-1,i,n,e,a,s,0),_("z","y","x",1,-1,i,n,-e,a,s,1),_("x","z","y",1,1,e,i,n,r,a,2),_("x","z","y",1,-1,e,i,-n,r,a,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new wn(u,3)),this.setAttribute("normal",new wn(h,3)),this.setAttribute("uv",new wn(f,2));function _(y,m,d,g,v,S,R,w,T,P,M){const E=S/T,C=R/P,H=S/2,B=R/2,X=w/2,K=T+1,q=P+1;let Y=0,I=0;const Z=new z;for(let J=0;J<q;J++){const ae=J*C-B;for(let fe=0;fe<K;fe++){const De=fe*E-H;Z[y]=De*g,Z[m]=ae*v,Z[d]=X,u.push(Z.x,Z.y,Z.z),Z[y]=0,Z[m]=0,Z[d]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(fe/T),f.push(1-J/P),Y+=1}}for(let J=0;J<P;J++)for(let ae=0;ae<T;ae++){const fe=p+ae+K*J,De=p+ae+K*(J+1),$=p+(ae+1)+K*(J+1),re=p+(ae+1)+K*J;l.push(fe,De,re),l.push(De,$,re),I+=6}o.addGroup(x,I,M),x+=I,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function aa(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Qt(t){const e={};for(let n=0;n<t.length;n++){const i=aa(t[n]);for(const r in i)e[r]=i[r]}return e}function DA(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function by(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const IA={clone:aa,merge:Qt};var UA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pr extends ma{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UA,this.fragmentShader=OA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=DA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Ty extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=bi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new z,nx=new ke,ix=new ke;class Dn extends Ty{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=uf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uf*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,n){return this.getViewBounds(e,nx,ix),n.subVectors(ix,nx)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ja*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ss=-90,Es=1;class FA extends Ht{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(Ss,Es,e,n);r.layers=this.layers,this.add(r);const s=new Dn(Ss,Es,e,n);s.layers=this.layers,this.add(s);const a=new Dn(Ss,Es,e,n);a.layers=this.layers,this.add(a);const o=new Dn(Ss,Es,e,n);o.layers=this.layers,this.add(o);const l=new Dn(Ss,Es,e,n);l.layers=this.layers,this.add(l);const u=new Dn(Ss,Es,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,p,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Ay extends rn{constructor(e,n,i,r,s,a,o,l,u,h){e=e!==void 0?e:[],n=n!==void 0?n:na,super(e,n,i,r,s,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kA extends Qr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ay(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Kn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ga(5,5,5),s=new pr({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:lr});s.uniforms.tEquirect.value=n;const a=new Qn(r,s),o=n.minFilter;return n.minFilter===Br&&(n.minFilter=Kn),new FA(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const xd=new z,BA=new z,jA=new He;class Gi{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=xd.subVectors(i,n).cross(BA.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(xd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||jA.getNormalMatrix(e),r=this.coplanarPoint(xd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tr=new uu,Sl=new z;class Pp{constructor(e=new Gi,n=new Gi,i=new Gi,r=new Gi,s=new Gi,a=new Gi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=bi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],x=r[8],_=r[9],y=r[10],m=r[11],d=r[12],g=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-s,p-u,m-x,S-d).normalize(),i[1].setComponents(l+s,p+u,m+x,S+d).normalize(),i[2].setComponents(l+a,p+h,m+_,S+g).normalize(),i[3].setComponents(l-a,p-h,m-_,S-g).normalize(),i[4].setComponents(l-o,p-f,m-y,S-v).normalize(),n===bi)i[5].setComponents(l+o,p+f,m+y,S+v).normalize();else if(n===Uc)i[5].setComponents(o,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ry(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function zA(t){const e=new WeakMap;function n(o,l){const u=o.array,h=o.usage,f=u.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,u,h),o.onUploadCallback();let x;if(u instanceof Float32Array)x=t.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?x=t.HALF_FLOAT:x=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=t.SHORT;else if(u instanceof Uint32Array)x=t.UNSIGNED_INT;else if(u instanceof Int32Array)x=t.INT;else if(u instanceof Int8Array)x=t.BYTE;else if(u instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,u){const h=l.array,f=l._updateRange,p=l.updateRanges;if(t.bindBuffer(u,o),f.count===-1&&p.length===0&&t.bufferSubData(u,0,h),p.length!==0){for(let x=0,_=p.length;x<_;x++){const y=p[x];t.bufferSubData(u,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}f.count!==-1&&(t.bufferSubData(u,f.offset*h.BYTES_PER_ELEMENT,h,f.offset,f.count),f.count=-1),l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}class du extends un{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,h=l+1,f=e/o,p=n/l,x=[],_=[],y=[],m=[];for(let d=0;d<h;d++){const g=d*p-a;for(let v=0;v<u;v++){const S=v*f-s;_.push(S,-g,0),y.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){const v=g+u*d,S=g+u*(d+1),R=g+1+u*(d+1),w=g+1+u*d;x.push(v,S,w),x.push(S,R,w)}this.setIndex(x),this.setAttribute("position",new wn(_,3)),this.setAttribute("normal",new wn(y,3)),this.setAttribute("uv",new wn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new du(e.width,e.height,e.widthSegments,e.heightSegments)}}var HA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,VA=`#ifdef USE_ALPHAHASH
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
#endif`,GA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$A=`#ifdef USE_AOMAP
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
#endif`,YA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KA=`#ifdef USE_BATCHING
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
#endif`,ZA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tR=`#ifdef USE_IRIDESCENCE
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
#endif`,nR=`#ifdef USE_BUMPMAP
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
#endif`,iR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oR=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uR=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dR=`#define PI 3.141592653589793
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
} // validated`,hR=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fR=`vec3 transformedNormal = objectNormal;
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
#endif`,pR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vR="gl_FragColor = linearToOutputTexel( gl_FragColor );",_R=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yR=`#ifdef USE_ENVMAP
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
#endif`,SR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ER=`#ifdef USE_ENVMAP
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
#endif`,MR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wR=`#ifdef USE_ENVMAP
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
#endif`,bR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CR=`#ifdef USE_GRADIENTMAP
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
}`,PR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DR=`uniform bool receiveShadow;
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
#endif`,IR=`#ifdef USE_ENVMAP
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
#endif`,UR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BR=`PhysicalMaterial material;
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
#endif`,jR=`struct PhysicalMaterial {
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
}`,zR=`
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
#endif`,HR=`#if defined( RE_IndirectDiffuse )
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
#endif`,VR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GR=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WR=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XR=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qR=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$R=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZR=`#if defined( USE_POINTS_UV )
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
#endif`,JR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i2=`#ifdef USE_MORPHTARGETS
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
#endif`,r2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u2=`#ifdef USE_NORMALMAP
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
#endif`,d2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T2=`float getShadowMask() {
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
}`,A2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R2=`#ifdef USE_SKINNING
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
#endif`,C2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P2=`#ifdef USE_SKINNING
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
#endif`,N2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U2=`#ifdef USE_TRANSMISSION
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
#endif`,O2=`#ifdef USE_TRANSMISSION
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H2=`uniform sampler2D t2D;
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
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`#include <common>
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
}`,$2=`#if DEPTH_PACKING == 3200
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
}`,Y2=`#define DISTANCE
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
}`,K2=`#define DISTANCE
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q2=`uniform float scale;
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
}`,eC=`uniform vec3 diffuse;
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
}`,tC=`#include <common>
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
}`,nC=`uniform vec3 diffuse;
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
}`,iC=`#define LAMBERT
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
}`,rC=`#define LAMBERT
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
}`,sC=`#define MATCAP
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
}`,aC=`#define MATCAP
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
}`,oC=`#define NORMAL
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
}`,lC=`#define NORMAL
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
}`,cC=`#define PHONG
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
}`,uC=`#define PHONG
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
}`,dC=`#define STANDARD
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
}`,hC=`#define STANDARD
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
}`,fC=`#define TOON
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
}`,pC=`#define TOON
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
}`,mC=`uniform float size;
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
}`,gC=`uniform vec3 diffuse;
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
}`,xC=`#include <common>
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
}`,vC=`uniform vec3 color;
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
}`,_C=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,yC=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:HA,alphahash_pars_fragment:VA,alphamap_fragment:GA,alphamap_pars_fragment:WA,alphatest_fragment:XA,alphatest_pars_fragment:qA,aomap_fragment:$A,aomap_pars_fragment:YA,batching_pars_vertex:KA,batching_vertex:ZA,begin_vertex:JA,beginnormal_vertex:QA,bsdfs:eR,iridescence_fragment:tR,bumpmap_pars_fragment:nR,clipping_planes_fragment:iR,clipping_planes_pars_fragment:rR,clipping_planes_pars_vertex:sR,clipping_planes_vertex:aR,color_fragment:oR,color_pars_fragment:lR,color_pars_vertex:cR,color_vertex:uR,common:dR,cube_uv_reflection_fragment:hR,defaultnormal_vertex:fR,displacementmap_pars_vertex:pR,displacementmap_vertex:mR,emissivemap_fragment:gR,emissivemap_pars_fragment:xR,colorspace_fragment:vR,colorspace_pars_fragment:_R,envmap_fragment:yR,envmap_common_pars_fragment:SR,envmap_pars_fragment:ER,envmap_pars_vertex:MR,envmap_physical_pars_fragment:IR,envmap_vertex:wR,fog_vertex:bR,fog_pars_vertex:TR,fog_fragment:AR,fog_pars_fragment:RR,gradientmap_pars_fragment:CR,lightmap_pars_fragment:PR,lights_lambert_fragment:NR,lights_lambert_pars_fragment:LR,lights_pars_begin:DR,lights_toon_fragment:UR,lights_toon_pars_fragment:OR,lights_phong_fragment:FR,lights_phong_pars_fragment:kR,lights_physical_fragment:BR,lights_physical_pars_fragment:jR,lights_fragment_begin:zR,lights_fragment_maps:HR,lights_fragment_end:VR,logdepthbuf_fragment:GR,logdepthbuf_pars_fragment:WR,logdepthbuf_pars_vertex:XR,logdepthbuf_vertex:qR,map_fragment:$R,map_pars_fragment:YR,map_particle_fragment:KR,map_particle_pars_fragment:ZR,metalnessmap_fragment:JR,metalnessmap_pars_fragment:QR,morphinstance_vertex:e2,morphcolor_vertex:t2,morphnormal_vertex:n2,morphtarget_pars_vertex:i2,morphtarget_vertex:r2,normal_fragment_begin:s2,normal_fragment_maps:a2,normal_pars_fragment:o2,normal_pars_vertex:l2,normal_vertex:c2,normalmap_pars_fragment:u2,clearcoat_normal_fragment_begin:d2,clearcoat_normal_fragment_maps:h2,clearcoat_pars_fragment:f2,iridescence_pars_fragment:p2,opaque_fragment:m2,packing:g2,premultiplied_alpha_fragment:x2,project_vertex:v2,dithering_fragment:_2,dithering_pars_fragment:y2,roughnessmap_fragment:S2,roughnessmap_pars_fragment:E2,shadowmap_pars_fragment:M2,shadowmap_pars_vertex:w2,shadowmap_vertex:b2,shadowmask_pars_fragment:T2,skinbase_vertex:A2,skinning_pars_vertex:R2,skinning_vertex:C2,skinnormal_vertex:P2,specularmap_fragment:N2,specularmap_pars_fragment:L2,tonemapping_fragment:D2,tonemapping_pars_fragment:I2,transmission_fragment:U2,transmission_pars_fragment:O2,uv_pars_fragment:F2,uv_pars_vertex:k2,uv_vertex:B2,worldpos_vertex:j2,background_vert:z2,background_frag:H2,backgroundCube_vert:V2,backgroundCube_frag:G2,cube_vert:W2,cube_frag:X2,depth_vert:q2,depth_frag:$2,distanceRGBA_vert:Y2,distanceRGBA_frag:K2,equirect_vert:Z2,equirect_frag:J2,linedashed_vert:Q2,linedashed_frag:eC,meshbasic_vert:tC,meshbasic_frag:nC,meshlambert_vert:iC,meshlambert_frag:rC,meshmatcap_vert:sC,meshmatcap_frag:aC,meshnormal_vert:oC,meshnormal_frag:lC,meshphong_vert:cC,meshphong_frag:uC,meshphysical_vert:dC,meshphysical_frag:hC,meshtoon_vert:fC,meshtoon_frag:pC,points_vert:mC,points_frag:gC,shadow_vert:xC,shadow_frag:vC,sprite_vert:_C,sprite_frag:yC},xe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},oi={basic:{uniforms:Qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Qt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Qt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Qt([xe.points,xe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Qt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Qt([xe.common,xe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Qt([xe.sprite,xe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Qt([xe.common,xe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Qt([xe.lights,xe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};oi.physical={uniforms:Qt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const El={r:0,b:0,g:0},Ar=new hi,SC=new St;function EC(t,e,n,i,r,s,a){const o=new Ye(0);let l=s===!0?0:1,u,h,f=null,p=0,x=null;function _(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?n:e).get(v)),v}function y(g){let v=!1;const S=_(g);S===null?d(o,l):S&&S.isColor&&(d(S,1),v=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(g,v){const S=_(v);S&&(S.isCubeTexture||S.mapping===lu)?(h===void 0&&(h=new Qn(new ga(1,1,1),new pr({name:"BackgroundCubeMaterial",uniforms:aa(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ar.copy(v.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(SC.makeRotationFromEuler(Ar)),h.material.toneMapped=it.getTransfer(S.colorSpace)!==ct,(f!==S||p!==S.version||x!==t.toneMapping)&&(h.material.needsUpdate=!0,f=S,p=S.version,x=t.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new Qn(new du(2,2),new pr({name:"BackgroundMaterial",uniforms:aa(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=it.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||x!==t.toneMapping)&&(u.material.needsUpdate=!0,f=S,p=S.version,x=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}function d(g,v){g.getRGB(El,by(t)),i.buffers.color.setClear(El.r,El.g,El.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(g,v=1){o.set(g),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,d(o,l)},render:y,addToRenderList:m}}function MC(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(E,C,H,B,X){let K=!1;const q=f(B,H,C);s!==q&&(s=q,u(s.object)),K=x(E,B,H,X),K&&_(E,B,H,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(E,C,H,B),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function u(E){return t.bindVertexArray(E)}function h(E){return t.deleteVertexArray(E)}function f(E,C,H){const B=H.wireframe===!0;let X=i[E.id];X===void 0&&(X={},i[E.id]=X);let K=X[C.id];K===void 0&&(K={},X[C.id]=K);let q=K[B];return q===void 0&&(q=p(l()),K[B]=q),q}function p(E){const C=[],H=[],B=[];for(let X=0;X<n;X++)C[X]=0,H[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:B,object:E,attributes:{},index:null}}function x(E,C,H,B){const X=s.attributes,K=C.attributes;let q=0;const Y=H.getAttributes();for(const I in Y)if(Y[I].location>=0){const J=X[I];let ae=K[I];if(ae===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),J===void 0||J.attribute!==ae||ae&&J.data!==ae.data)return!0;q++}return s.attributesNum!==q||s.index!==B}function _(E,C,H,B){const X={},K=C.attributes;let q=0;const Y=H.getAttributes();for(const I in Y)if(Y[I].location>=0){let J=K[I];J===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(J=E.instanceColor));const ae={};ae.attribute=J,J&&J.data&&(ae.data=J.data),X[I]=ae,q++}s.attributes=X,s.attributesNum=q,s.index=B}function y(){const E=s.newAttributes;for(let C=0,H=E.length;C<H;C++)E[C]=0}function m(E){d(E,0)}function d(E,C){const H=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;H[E]=1,B[E]===0&&(t.enableVertexAttribArray(E),B[E]=1),X[E]!==C&&(t.vertexAttribDivisor(E,C),X[E]=C)}function g(){const E=s.newAttributes,C=s.enabledAttributes;for(let H=0,B=C.length;H<B;H++)C[H]!==E[H]&&(t.disableVertexAttribArray(H),C[H]=0)}function v(E,C,H,B,X,K,q){q===!0?t.vertexAttribIPointer(E,C,H,X,K):t.vertexAttribPointer(E,C,H,B,X,K)}function S(E,C,H,B){y();const X=B.attributes,K=H.getAttributes(),q=C.defaultAttributeValues;for(const Y in K){const I=K[Y];if(I.location>=0){let Z=X[Y];if(Z===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){const J=Z.normalized,ae=Z.itemSize,fe=e.get(Z);if(fe===void 0)continue;const De=fe.buffer,$=fe.type,re=fe.bytesPerElement,pe=$===t.INT||$===t.UNSIGNED_INT||Z.gpuType===Sp;if(Z.isInterleavedBufferAttribute){const ie=Z.data,k=ie.stride,ge=Z.offset;if(ie.isInstancedInterleavedBuffer){for(let Pe=0;Pe<I.locationSize;Pe++)d(I.location+Pe,ie.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Pe=0;Pe<I.locationSize;Pe++)m(I.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,De);for(let Pe=0;Pe<I.locationSize;Pe++)v(I.location+Pe,ae/I.locationSize,$,J,k*re,(ge+ae/I.locationSize*Pe)*re,pe)}else{if(Z.isInstancedBufferAttribute){for(let ie=0;ie<I.locationSize;ie++)d(I.location+ie,Z.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ie=0;ie<I.locationSize;ie++)m(I.location+ie);t.bindBuffer(t.ARRAY_BUFFER,De);for(let ie=0;ie<I.locationSize;ie++)v(I.location+ie,ae/I.locationSize,$,J,ae*re,ae/I.locationSize*ie*re,pe)}}else if(q!==void 0){const J=q[Y];if(J!==void 0)switch(J.length){case 2:t.vertexAttrib2fv(I.location,J);break;case 3:t.vertexAttrib3fv(I.location,J);break;case 4:t.vertexAttrib4fv(I.location,J);break;default:t.vertexAttrib1fv(I.location,J)}}}}g()}function R(){P();for(const E in i){const C=i[E];for(const H in C){const B=C[H];for(const X in B)h(B[X].object),delete B[X];delete C[H]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const C=i[E.id];for(const H in C){const B=C[H];for(const X in B)h(B[X].object),delete B[X];delete C[H]}delete i[E.id]}function T(E){for(const C in i){const H=i[C];if(H[E.id]===void 0)continue;const B=H[E.id];for(const X in B)h(B[X].object),delete B[X];delete H[E.id]}}function P(){M(),a=!0,s!==r&&(s=r,u(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:g}}function wC(t,e,n){let i;function r(u){i=u}function s(u,h){t.drawArrays(i,u,h),n.update(h,i,1)}function a(u,h,f){f!==0&&(t.drawArraysInstanced(i,u,h,f),n.update(h,i,f))}function o(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,f);let x=0;for(let _=0;_<f;_++)x+=h[_];n.update(x,i,1)}function l(u,h,f,p){if(f===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<u.length;_++)a(u[_],h[_],p[_]);else{x.multiDrawArraysInstancedWEBGL(i,u,0,h,0,p,0,f);let _=0;for(let y=0;y<f;y++)_+=h[y];for(let y=0;y<p.length;y++)n.update(_,i,p[y])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bC(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==Jn&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const T=w===Io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ni&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==wi&&!T)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const f=n.logarithmicDepthBuffer===!0,p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),d=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:d,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:S,maxSamples:R}}function TC(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Gi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const x=f.length!==0||p||i!==0||r;return r=p,i=f.length,x},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){n=h(f,p,0)},this.setState=function(f,p,x){const _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=t.get(f);if(!r||_===null||_.length===0||s&&!m)s?h(null):u();else{const g=s?0:i,v=g*4;let S=d.clippingState||null;l.value=S,S=h(_,p,v,x);for(let R=0;R!==v;++R)S[R]=n[R];d.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,x,_){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=l.value,_!==!0||m===null){const d=x+y*4,g=p.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,S=x;v!==y;++v,S+=4)a.copy(f[v]).applyMatrix4(g,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function AC(t){let e=new WeakMap;function n(a,o){return o===Dh?a.mapping=na:o===Ih&&(a.mapping=ia),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Dh||o===Ih)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const u=new kA(l.height);return u.fromEquirectangularTexture(t,a),e.set(a,u),a.addEventListener("dispose",r),n(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Cy extends Ty{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Fs=4,rx=[.125,.215,.35,.446,.526,.582],Dr=20,vd=new Cy,sx=new Ye;let _d=null,yd=0,Sd=0,Ed=!1;const Nr=(1+Math.sqrt(5))/2,Ms=1/Nr,ax=[new z(-Nr,Ms,0),new z(Nr,Ms,0),new z(-Ms,0,Nr),new z(Ms,0,Nr),new z(0,Nr,-Ms),new z(0,Nr,Ms),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class ox{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){_d=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_d,yd,Sd),this._renderer.xr.enabled=Ed,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===na||e.mapping===ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_d=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Io,format:Jn,colorSpace:Sr,depthBuffer:!1},r=lx(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lx(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=RC(s)),this._blurMaterial=CC(s,e,n)}return r}_compileMaterial(e){const n=new Qn(this._lodPlanes[0],e);this._renderer.compile(n,vd)}_sceneToCubeUV(e,n,i,r){const o=new Dn(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(sx),h.toneMapping=cr,h.autoClear=!1;const x=new Cp({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),_=new Qn(new ga,x);let y=!1;const m=e.background;m?m.isColor&&(x.color.copy(m),e.background=null,y=!0):(x.color.copy(sx),y=!0);for(let d=0;d<6;d++){const g=d%3;g===0?(o.up.set(0,l[d],0),o.lookAt(u[d],0,0)):g===1?(o.up.set(0,0,l[d]),o.lookAt(0,u[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,u[d]));const v=this._cubeSize;Ml(r,g*v,d>2?v:0,v,v),h.setRenderTarget(r),y&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===na||e.mapping===ia;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cx());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Qn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ml(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,vd)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ax[(r-s-1)%ax.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Qn(this._lodPlanes[r],u),p=u.uniforms,x=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*Dr-1),y=s/_,m=isFinite(s)?1+Math.floor(h*y):Dr;m>Dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Dr}`);const d=[];let g=0;for(let T=0;T<Dr;++T){const P=T/y,M=Math.exp(-P*P/2);d.push(M),T===0?g+=M:T<m&&(g+=2*M)}for(let T=0;T<d.length;T++)d[T]=d[T]/g;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:v}=this;p.dTheta.value=_,p.mipInt.value=v-i;const S=this._sizeLods[r],R=3*S*(r>v-Fs?r-v+Fs:0),w=4*(this._cubeSize-S);Ml(n,R,w,3*S,2*S),l.setRenderTarget(n),l.render(f,vd)}}function RC(t){const e=[],n=[],i=[];let r=t;const s=t-Fs+1+rx.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-Fs?l=rx[a-t+Fs-1]:a===0&&(l=0),i.push(l);const u=1/(o-2),h=-u,f=1+u,p=[h,h,f,h,f,f,h,h,f,f,h,f],x=6,_=6,y=3,m=2,d=1,g=new Float32Array(y*_*x),v=new Float32Array(m*_*x),S=new Float32Array(d*_*x);for(let w=0;w<x;w++){const T=w%3*2/3-1,P=w>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];g.set(M,y*_*w),v.set(p,m*_*w);const E=[w,w,w,w,w,w];S.set(E,d*_*w)}const R=new un;R.setAttribute("position",new di(g,y)),R.setAttribute("uv",new di(v,m)),R.setAttribute("faceIndex",new di(S,d)),e.push(R),r>Fs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function lx(t,e,n){const i=new Qr(t,e,n);return i.texture.mapping=lu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ml(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function CC(t,e,n){const i=new Float32Array(Dr),r=new z(0,1,0);return new pr({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Np(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function cx(){return new pr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Np(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function ux(){return new pr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Np(){return`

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
	`}function PC(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,u=l===Dh||l===Ih,h=l===na||l===ia;if(u||h){let f=e.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new ox(t)),f=u?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const x=o.image;return u&&x&&x.height>0||h&&x&&r(x)?(n===null&&(n=new ox(t)),f=u?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function s(o){const l=o.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function NC(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Qa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function LC(t,e,n,i){const r={},s=new WeakMap;function a(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);for(const _ in p.morphAttributes){const y=p.morphAttributes[_];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}p.removeEventListener("dispose",a),delete r[p.id];const x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,n.memory.geometries++),p}function l(f){const p=f.attributes;for(const _ in p)e.update(p[_],t.ARRAY_BUFFER);const x=f.morphAttributes;for(const _ in x){const y=x[_];for(let m=0,d=y.length;m<d;m++)e.update(y[m],t.ARRAY_BUFFER)}}function u(f){const p=[],x=f.index,_=f.attributes.position;let y=0;if(x!==null){const g=x.array;y=x.version;for(let v=0,S=g.length;v<S;v+=3){const R=g[v+0],w=g[v+1],T=g[v+2];p.push(R,w,w,T,T,R)}}else if(_!==void 0){const g=_.array;y=_.version;for(let v=0,S=g.length/3-1;v<S;v+=3){const R=v+0,w=v+1,T=v+2;p.push(R,w,w,T,T,R)}}else return;const m=new(vy(p)?wy:My)(p,1);m.version=y;const d=s.get(f);d&&e.remove(d),s.set(f,m)}function h(f){const p=s.get(f);if(p){const x=f.index;x!==null&&p.version<x.version&&u(f)}else u(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function DC(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,x){t.drawElements(i,x,s,p*a),n.update(x,i,1)}function u(p,x,_){_!==0&&(t.drawElementsInstanced(i,x,s,p*a,_),n.update(x,i,_))}function h(p,x,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,s,p,0,_);let m=0;for(let d=0;d<_;d++)m+=x[d];n.update(m,i,1)}function f(p,x,_,y){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)u(p[d]/a,x[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(i,x,0,s,p,0,y,0,_);let d=0;for(let g=0;g<_;g++)d+=x[g];for(let g=0;g<y.length;g++)n.update(d,i,y[g])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function IC(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function UC(t,e,n){const i=new WeakMap,r=new Pt;function s(a,o,l){const u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==f){let E=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var x=E;p!==void 0&&p.texture.dispose();const _=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),y===!0&&(S=2),m===!0&&(S=3);let R=o.attributes.position.count*S,w=1;R>e.maxTextureSize&&(w=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const T=new Float32Array(R*w*4*f),P=new yy(T,R,w,f);P.type=wi,P.needsUpdate=!0;const M=S*4;for(let C=0;C<f;C++){const H=d[C],B=g[C],X=v[C],K=R*w*4*C;for(let q=0;q<H.count;q++){const Y=q*M;_===!0&&(r.fromBufferAttribute(H,q),T[K+Y+0]=r.x,T[K+Y+1]=r.y,T[K+Y+2]=r.z,T[K+Y+3]=0),y===!0&&(r.fromBufferAttribute(B,q),T[K+Y+4]=r.x,T[K+Y+5]=r.y,T[K+Y+6]=r.z,T[K+Y+7]=0),m===!0&&(r.fromBufferAttribute(X,q),T[K+Y+8]=r.x,T[K+Y+9]=r.y,T[K+Y+10]=r.z,T[K+Y+11]=X.itemSize===4?r.w:1)}}p={count:f,texture:P,size:new ke(R,w)},i.set(o,p),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let m=0;m<u.length;m++)_+=u[m];const y=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function OC(t,e,n,i){let r=new WeakMap;function s(l){const u=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:a}}class Py extends rn{constructor(e,n,i,r,s,a,o,l,u,h=Ws){if(h!==Ws&&h!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ws&&(i=Jr),i===void 0&&h===sa&&(i=ra),super(null,r,s,a,o,l,h,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Ny=new rn,dx=new Py(1,1),Ly=new yy,Dy=new EA,Iy=new Ay,hx=[],fx=[],px=new Float32Array(16),mx=new Float32Array(9),gx=new Float32Array(4);function xa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=hx[r];if(s===void 0&&(s=new Float32Array(r),hx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Lt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Dt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function hu(t,e){let n=fx[e];n===void 0&&(n=new Int32Array(e),fx[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function FC(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function kC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Lt(n,e))return;t.uniform2fv(this.addr,e),Dt(n,e)}}function BC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Lt(n,e))return;t.uniform3fv(this.addr,e),Dt(n,e)}}function jC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Lt(n,e))return;t.uniform4fv(this.addr,e),Dt(n,e)}}function zC(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Lt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Dt(n,e)}else{if(Lt(n,i))return;gx.set(i),t.uniformMatrix2fv(this.addr,!1,gx),Dt(n,i)}}function HC(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Lt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Dt(n,e)}else{if(Lt(n,i))return;mx.set(i),t.uniformMatrix3fv(this.addr,!1,mx),Dt(n,i)}}function VC(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Lt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Dt(n,e)}else{if(Lt(n,i))return;px.set(i),t.uniformMatrix4fv(this.addr,!1,px),Dt(n,i)}}function GC(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function WC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Lt(n,e))return;t.uniform2iv(this.addr,e),Dt(n,e)}}function XC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Lt(n,e))return;t.uniform3iv(this.addr,e),Dt(n,e)}}function qC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Lt(n,e))return;t.uniform4iv(this.addr,e),Dt(n,e)}}function $C(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function YC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Lt(n,e))return;t.uniform2uiv(this.addr,e),Dt(n,e)}}function KC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Lt(n,e))return;t.uniform3uiv(this.addr,e),Dt(n,e)}}function ZC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Lt(n,e))return;t.uniform4uiv(this.addr,e),Dt(n,e)}}function JC(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(dx.compareFunction=xy,s=dx):s=Ny,n.setTexture2D(e||s,r)}function QC(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Dy,r)}function eP(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Iy,r)}function tP(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ly,r)}function nP(t){switch(t){case 5126:return FC;case 35664:return kC;case 35665:return BC;case 35666:return jC;case 35674:return zC;case 35675:return HC;case 35676:return VC;case 5124:case 35670:return GC;case 35667:case 35671:return WC;case 35668:case 35672:return XC;case 35669:case 35673:return qC;case 5125:return $C;case 36294:return YC;case 36295:return KC;case 36296:return ZC;case 35678:case 36198:case 36298:case 36306:case 35682:return JC;case 35679:case 36299:case 36307:return QC;case 35680:case 36300:case 36308:case 36293:return eP;case 36289:case 36303:case 36311:case 36292:return tP}}function iP(t,e){t.uniform1fv(this.addr,e)}function rP(t,e){const n=xa(e,this.size,2);t.uniform2fv(this.addr,n)}function sP(t,e){const n=xa(e,this.size,3);t.uniform3fv(this.addr,n)}function aP(t,e){const n=xa(e,this.size,4);t.uniform4fv(this.addr,n)}function oP(t,e){const n=xa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function lP(t,e){const n=xa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function cP(t,e){const n=xa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function uP(t,e){t.uniform1iv(this.addr,e)}function dP(t,e){t.uniform2iv(this.addr,e)}function hP(t,e){t.uniform3iv(this.addr,e)}function fP(t,e){t.uniform4iv(this.addr,e)}function pP(t,e){t.uniform1uiv(this.addr,e)}function mP(t,e){t.uniform2uiv(this.addr,e)}function gP(t,e){t.uniform3uiv(this.addr,e)}function xP(t,e){t.uniform4uiv(this.addr,e)}function vP(t,e,n){const i=this.cache,r=e.length,s=hu(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Ny,s[a])}function _P(t,e,n){const i=this.cache,r=e.length,s=hu(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Dy,s[a])}function yP(t,e,n){const i=this.cache,r=e.length,s=hu(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Iy,s[a])}function SP(t,e,n){const i=this.cache,r=e.length,s=hu(n,r);Lt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Ly,s[a])}function EP(t){switch(t){case 5126:return iP;case 35664:return rP;case 35665:return sP;case 35666:return aP;case 35674:return oP;case 35675:return lP;case 35676:return cP;case 5124:case 35670:return uP;case 35667:case 35671:return dP;case 35668:case 35672:return hP;case 35669:case 35673:return fP;case 5125:return pP;case 36294:return mP;case 36295:return gP;case 36296:return xP;case 35678:case 36198:case 36298:case 36306:case 35682:return vP;case 35679:case 36299:case 36307:return _P;case 35680:case 36300:case 36308:case 36293:return yP;case 36289:case 36303:case 36311:case 36292:return SP}}class MP{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=nP(n.type)}}class wP{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=EP(n.type)}}class bP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Md=/(\w+)(\])?(\[|\.)?/g;function xx(t,e){t.seq.push(e),t.map[e.id]=e}function TP(t,e,n){const i=t.name,r=i.length;for(Md.lastIndex=0;;){const s=Md.exec(i),a=Md.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){xx(n,u===void 0?new MP(o,t,e):new wP(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new bP(o),xx(n,f)),n=f}}}class Ql{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);TP(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function vx(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const AP=37297;let RP=0;function CP(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function PP(t){const e=it.getPrimaries(it.workingColorSpace),n=it.getPrimaries(t);let i;switch(e===n?i="":e===Ic&&n===Dc?i="LinearDisplayP3ToLinearSRGB":e===Dc&&n===Ic&&(i="LinearSRGBToLinearDisplayP3"),t){case Sr:case cu:return[i,"LinearTransferOETF"];case qn:case Ap:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function _x(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+CP(t.getShaderSource(e),a)}else return r}function NP(t,e){const n=PP(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function LP(t,e){let n;switch(e){case YT:n="Linear";break;case KT:n="Reinhard";break;case ZT:n="Cineon";break;case JT:n="ACESFilmic";break;case eA:n="AgX";break;case tA:n="Neutral";break;case QT:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wl=new z;function DP(){it.getLuminanceCoefficients(wl);const t=wl.x.toFixed(4),e=wl.y.toFixed(4),n=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IP(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function UP(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function OP(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ja(t){return t!==""}function yx(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sx(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const FP=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(t){return t.replace(FP,BP)}const kP=new Map;function BP(t,e){let n=ze[e];if(n===void 0){const i=kP.get(e);if(i!==void 0)n=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return df(n)}const jP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ex(t){return t.replace(jP,zP)}function zP(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mx(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function HP(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===iy?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===ST?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function VP(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case na:case ia:e="ENVMAP_TYPE_CUBE";break;case lu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GP(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ia:e="ENVMAP_MODE_REFRACTION";break}return e}function WP(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case ry:e="ENVMAP_BLENDING_MULTIPLY";break;case qT:e="ENVMAP_BLENDING_MIX";break;case $T:e="ENVMAP_BLENDING_ADD";break}return e}function XP(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function qP(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=HP(n),u=VP(n),h=GP(n),f=WP(n),p=XP(n),x=IP(n),_=UP(s),y=r.createProgram();let m,d,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ja).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ja).join(`
`),d.length>0&&(d+=`
`)):(m=[Mx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),d=[Mx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==cr?"#define TONE_MAPPING":"",n.toneMapping!==cr?ze.tonemapping_pars_fragment:"",n.toneMapping!==cr?LP("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,NP("linearToOutputTexel",n.outputColorSpace),DP(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ja).join(`
`)),a=df(a),a=yx(a,n),a=Sx(a,n),o=df(o),o=yx(o,n),o=Sx(o,n),a=Ex(a),o=Ex(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===kg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===kg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=g+m+a,S=g+d+o,R=vx(r,r.VERTEX_SHADER,v),w=vx(r,r.FRAGMENT_SHADER,S);r.attachShader(y,R),r.attachShader(y,w),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function T(C){if(t.debug.checkShaderErrors){const H=r.getProgramInfoLog(y).trim(),B=r.getShaderInfoLog(R).trim(),X=r.getShaderInfoLog(w).trim();let K=!0,q=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(K=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,R,w);else{const Y=_x(r,R,"vertex"),I=_x(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Y+`
`+I)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||X==="")&&(q=!1);q&&(C.diagnostics={runnable:K,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:d}})}r.deleteShader(R),r.deleteShader(w),P=new Ql(r,y),M=OP(r,y)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(y,AP)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=RP++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=w,this}let $P=0;class YP{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new KP(e),n.set(e,i)),i}}class KP{constructor(e){this.id=$P++,this.code=e,this.usedTimes=0}}function ZP(t,e,n,i,r,s,a){const o=new Sy,l=new YP,u=new Set,h=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let x=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return u.add(M),M===0?"uv":`uv${M}`}function m(M,E,C,H,B){const X=H.fog,K=B.geometry,q=M.isMeshStandardMaterial?H.environment:null,Y=(M.isMeshStandardMaterial?n:e).get(M.envMap||q),I=Y&&Y.mapping===lu?Y.image.height:null,Z=_[M.type];M.precision!==null&&(x=r.getMaxPrecision(M.precision),x!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",x,"instead."));const J=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ae=J!==void 0?J.length:0;let fe=0;K.morphAttributes.position!==void 0&&(fe=1),K.morphAttributes.normal!==void 0&&(fe=2),K.morphAttributes.color!==void 0&&(fe=3);let De,$,re,pe;if(Z){const Qe=oi[Z];De=Qe.vertexShader,$=Qe.fragmentShader}else De=M.vertexShader,$=M.fragmentShader,l.update(M),re=l.getVertexShaderID(M),pe=l.getFragmentShaderID(M);const ie=t.getRenderTarget(),k=B.isInstancedMesh===!0,ge=B.isBatchedMesh===!0,Pe=!!M.map,at=!!M.matcap,L=!!Y,Xe=!!M.aoMap,Ve=!!M.lightMap,Ze=!!M.bumpMap,Ae=!!M.normalMap,Je=!!M.displacementMap,le=!!M.emissiveMap,Te=!!M.metalnessMap,N=!!M.roughnessMap,b=M.anisotropy>0,W=M.clearcoat>0,ee=M.dispersion>0,ne=M.iridescence>0,se=M.sheen>0,Ne=M.transmission>0,ve=b&&!!M.anisotropyMap,Ee=W&&!!M.clearcoatMap,je=W&&!!M.clearcoatNormalMap,ce=W&&!!M.clearcoatRoughnessMap,Se=ne&&!!M.iridescenceMap,qe=ne&&!!M.iridescenceThicknessMap,Fe=se&&!!M.sheenColorMap,Me=se&&!!M.sheenRoughnessMap,Be=!!M.specularMap,Ge=!!M.specularColorMap,ht=!!M.specularIntensityMap,U=Ne&&!!M.transmissionMap,ue=Ne&&!!M.thicknessMap,Q=!!M.gradientMap,te=!!M.alphaMap,he=M.alphaTest>0,Ie=!!M.alphaHash,$e=!!M.extensions;let wt=cr;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(wt=t.toneMapping);const kt={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:$,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:x,batching:ge,batchingColor:ge&&B._colorsTexture!==null,instancing:k,instancingColor:k&&B.instanceColor!==null,instancingMorph:k&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Sr,alphaToCoverage:!!M.alphaToCoverage,map:Pe,matcap:at,envMap:L,envMapMode:L&&Y.mapping,envMapCubeUVHeight:I,aoMap:Xe,lightMap:Ve,bumpMap:Ze,normalMap:Ae,displacementMap:p&&Je,emissiveMap:le,normalMapObjectSpace:Ae&&M.normalMapType===sA,normalMapTangentSpace:Ae&&M.normalMapType===gy,metalnessMap:Te,roughnessMap:N,anisotropy:b,anisotropyMap:ve,clearcoat:W,clearcoatMap:Ee,clearcoatNormalMap:je,clearcoatRoughnessMap:ce,dispersion:ee,iridescence:ne,iridescenceMap:Se,iridescenceThicknessMap:qe,sheen:se,sheenColorMap:Fe,sheenRoughnessMap:Me,specularMap:Be,specularColorMap:Ge,specularIntensityMap:ht,transmission:Ne,transmissionMap:U,thicknessMap:ue,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Gs&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:he,alphaHash:Ie,combine:M.combine,mapUv:Pe&&y(M.map.channel),aoMapUv:Xe&&y(M.aoMap.channel),lightMapUv:Ve&&y(M.lightMap.channel),bumpMapUv:Ze&&y(M.bumpMap.channel),normalMapUv:Ae&&y(M.normalMap.channel),displacementMapUv:Je&&y(M.displacementMap.channel),emissiveMapUv:le&&y(M.emissiveMap.channel),metalnessMapUv:Te&&y(M.metalnessMap.channel),roughnessMapUv:N&&y(M.roughnessMap.channel),anisotropyMapUv:ve&&y(M.anisotropyMap.channel),clearcoatMapUv:Ee&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:je&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(M.sheenRoughnessMap.channel),specularMapUv:Be&&y(M.specularMap.channel),specularColorMapUv:Ge&&y(M.specularColorMap.channel),specularIntensityMapUv:ht&&y(M.specularIntensityMap.channel),transmissionMapUv:U&&y(M.transmissionMap.channel),thicknessMapUv:ue&&y(M.thicknessMap.channel),alphaMapUv:te&&y(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ae||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(Pe||te),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:fe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:wt,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Yn,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$e&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&M.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=u.has(1),kt.vertexUv2s=u.has(2),kt.vertexUv3s=u.has(3),u.clear(),kt}function d(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)E.push(C),E.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(g(E,M),v(E,M),E.push(t.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function g(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.doubleSided&&o.enable(10),E.flipSided&&o.enable(11),E.useDepthPacking&&o.enable(12),E.dithering&&o.enable(13),E.transmission&&o.enable(14),E.sheen&&o.enable(15),E.opaque&&o.enable(16),E.pointsUvs&&o.enable(17),E.decodeVideoTexture&&o.enable(18),E.alphaToCoverage&&o.enable(19),M.push(o.mask)}function S(M){const E=_[M.type];let C;if(E){const H=oi[E];C=IA.clone(H.uniforms)}else C=M.uniforms;return C}function R(M,E){let C;for(let H=0,B=h.length;H<B;H++){const X=h[H];if(X.cacheKey===E){C=X,++C.usedTimes;break}}return C===void 0&&(C=new qP(t,E,M,s),h.push(C)),C}function w(M){if(--M.usedTimes===0){const E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:P}}function JP(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function QP(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function wx(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function bx(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f,p,x,_,y,m){let d=t[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:x,groupOrder:_,renderOrder:f.renderOrder,z:y,group:m},t[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=x,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=y,d.group=m),e++,d}function o(f,p,x,_,y,m){const d=a(f,p,x,_,y,m);x.transmission>0?i.push(d):x.transparent===!0?r.push(d):n.push(d)}function l(f,p,x,_,y,m){const d=a(f,p,x,_,y,m);x.transmission>0?i.unshift(d):x.transparent===!0?r.unshift(d):n.unshift(d)}function u(f,p){n.length>1&&n.sort(f||QP),i.length>1&&i.sort(p||wx),r.length>1&&r.sort(p||wx)}function h(){for(let f=e,p=t.length;f<p;f++){const x=t[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:u}}function eN(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new bx,t.set(i,[a])):r>=s.length?(a=new bx,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function tN(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new z,color:new Ye};break;case"SpotLight":n={position:new z,direction:new z,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function nN(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let iN=0;function rN(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sN(t){const e=new tN,n=nN(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new St,a=new St;function o(u){let h=0,f=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let x=0,_=0,y=0,m=0,d=0,g=0,v=0,S=0,R=0,w=0,T=0;u.sort(rN);for(let M=0,E=u.length;M<E;M++){const C=u[M],H=C.color,B=C.intensity,X=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*B,f+=H.g*B,p+=H.b*B;else if(C.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(C.sh.coefficients[q],B);T++}else if(C.isDirectionalLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,I=n.get(C);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,i.directionalShadow[x]=I,i.directionalShadowMap[x]=K,i.directionalShadowMatrix[x]=C.shadow.matrix,g++}i.directional[x]=q,x++}else if(C.isSpotLight){const q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(H).multiplyScalar(B),q.distance=X,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,i.spot[y]=q;const Y=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,Y.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[y]=Y.matrix,C.castShadow){const I=n.get(C);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,i.spotShadow[y]=I,i.spotShadowMap[y]=K,S++}y++}else if(C.isRectAreaLight){const q=e.get(C);q.color.copy(H).multiplyScalar(B),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=q,m++}else if(C.isPointLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){const Y=C.shadow,I=n.get(C);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,I.shadowCameraNear=Y.camera.near,I.shadowCameraFar=Y.camera.far,i.pointShadow[_]=I,i.pointShadowMap[_]=K,i.pointShadowMatrix[_]=C.shadow.matrix,v++}i.point[_]=q,_++}else if(C.isHemisphereLight){const q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(B),q.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[d]=q,d++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const P=i.hash;(P.directionalLength!==x||P.pointLength!==_||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==g||P.numPointShadows!==v||P.numSpotShadows!==S||P.numSpotMaps!==R||P.numLightProbes!==T)&&(i.directional.length=x,i.spot.length=y,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=S+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,P.directionalLength=x,P.pointLength=_,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=g,P.numPointShadows=v,P.numSpotShadows=S,P.numSpotMaps=R,P.numLightProbes=T,i.version=iN++)}function l(u,h){let f=0,p=0,x=0,_=0,y=0;const m=h.matrixWorldInverse;for(let d=0,g=u.length;d<g;d++){const v=u[d];if(v.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(v.isSpotLight){const S=i.spot[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),x++}else if(v.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const S=i.hemi[y];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function Tx(t){const e=new sN(t),n=[],i=[];function r(h){u.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function a(h){i.push(h)}function o(){e.setup(n)}function l(h){e.setupView(n,h)}const u={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function aN(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Tx(t),e.set(r,[o])):s>=a.length?(o=new Tx(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}class oN extends ma{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lN extends ma{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const cN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uN=`uniform sampler2D shadow_pass;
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
}`;function dN(t,e,n){let i=new Pp;const r=new ke,s=new ke,a=new Pt,o=new oN({depthPacking:rA}),l=new lN,u={},h=n.maxTextureSize,f={[fr]:gn,[gn]:fr,[Yn]:Yn},p=new pr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:cN,fragmentShader:uN}),x=p.clone();x.defines.HORIZONTAL_PASS=1;const _=new un;_.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Qn(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iy;let d=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=t.getRenderTarget(),E=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),H=t.state;H.setBlending(lr),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=d!==_i&&this.type===_i,X=d===_i&&this.type!==_i;for(let K=0,q=w.length;K<q;K++){const Y=w[K],I=Y.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const Z=I.getFrameExtents();if(r.multiply(Z),s.copy(I.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,I.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,I.mapSize.y=s.y)),I.map===null||B===!0||X===!0){const ae=this.type!==_i?{minFilter:Un,magFilter:Un}:{};I.map!==null&&I.map.dispose(),I.map=new Qr(r.x,r.y,ae),I.map.texture.name=Y.name+".shadowMap",I.camera.updateProjectionMatrix()}t.setRenderTarget(I.map),t.clear();const J=I.getViewportCount();for(let ae=0;ae<J;ae++){const fe=I.getViewport(ae);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),H.viewport(a),I.updateMatrices(Y,ae),i=I.getFrustum(),S(T,P,I.camera,Y,this.type)}I.isPointLightShadow!==!0&&this.type===_i&&g(I,P),I.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(M,E,C)};function g(w,T){const P=e.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,x.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qr(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(T,null,P,p,y,null),x.uniforms.shadow_pass.value=w.mapPass.texture,x.uniforms.resolution.value=w.mapSize,x.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(T,null,P,x,y,null)}function v(w,T,P,M){let E=null;const C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=P.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=E.uuid,B=T.uuid;let X=u[H];X===void 0&&(X={},u[H]=X);let K=X[B];K===void 0&&(K=E.clone(),X[B]=K,T.addEventListener("dispose",R)),E=K}if(E.visible=T.visible,E.wireframe=T.wireframe,M===_i?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:f[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const H=t.properties.get(E);H.light=P}return E}function S(w,T,P,M,E){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===_i)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const B=e.update(w),X=w.material;if(Array.isArray(X)){const K=B.groups;for(let q=0,Y=K.length;q<Y;q++){const I=K[q],Z=X[I.materialIndex];if(Z&&Z.visible){const J=v(w,Z,M,E);w.onBeforeShadow(t,w,T,P,B,J,I),t.renderBufferDirect(P,null,B,J,w,I),w.onAfterShadow(t,w,T,P,B,J,I)}}}else if(X.visible){const K=v(w,X,M,E);w.onBeforeShadow(t,w,T,P,B,K,null),t.renderBufferDirect(P,null,B,K,w,null),w.onAfterShadow(t,w,T,P,B,K,null)}}const H=w.children;for(let B=0,X=H.length;B<X;B++)S(H[B],T,P,M,E)}function R(w){w.target.removeEventListener("dispose",R);for(const P in u){const M=u[P],E=w.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function hN(t){function e(){let U=!1;const ue=new Pt;let Q=null;const te=new Pt(0,0,0,0);return{setMask:function(he){Q!==he&&!U&&(t.colorMask(he,he,he,he),Q=he)},setLocked:function(he){U=he},setClear:function(he,Ie,$e,wt,kt){kt===!0&&(he*=wt,Ie*=wt,$e*=wt),ue.set(he,Ie,$e,wt),te.equals(ue)===!1&&(t.clearColor(he,Ie,$e,wt),te.copy(ue))},reset:function(){U=!1,Q=null,te.set(-1,0,0,0)}}}function n(){let U=!1,ue=null,Q=null,te=null;return{setTest:function(he){he?pe(t.DEPTH_TEST):ie(t.DEPTH_TEST)},setMask:function(he){ue!==he&&!U&&(t.depthMask(he),ue=he)},setFunc:function(he){if(Q!==he){switch(he){case jT:t.depthFunc(t.NEVER);break;case zT:t.depthFunc(t.ALWAYS);break;case HT:t.depthFunc(t.LESS);break;case Nc:t.depthFunc(t.LEQUAL);break;case VT:t.depthFunc(t.EQUAL);break;case GT:t.depthFunc(t.GEQUAL);break;case WT:t.depthFunc(t.GREATER);break;case XT:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Q=he}},setLocked:function(he){U=he},setClear:function(he){te!==he&&(t.clearDepth(he),te=he)},reset:function(){U=!1,ue=null,Q=null,te=null}}}function i(){let U=!1,ue=null,Q=null,te=null,he=null,Ie=null,$e=null,wt=null,kt=null;return{setTest:function(Qe){U||(Qe?pe(t.STENCIL_TEST):ie(t.STENCIL_TEST))},setMask:function(Qe){ue!==Qe&&!U&&(t.stencilMask(Qe),ue=Qe)},setFunc:function(Qe,fi,ii){(Q!==Qe||te!==fi||he!==ii)&&(t.stencilFunc(Qe,fi,ii),Q=Qe,te=fi,he=ii)},setOp:function(Qe,fi,ii){(Ie!==Qe||$e!==fi||wt!==ii)&&(t.stencilOp(Qe,fi,ii),Ie=Qe,$e=fi,wt=ii)},setLocked:function(Qe){U=Qe},setClear:function(Qe){kt!==Qe&&(t.clearStencil(Qe),kt=Qe)},reset:function(){U=!1,ue=null,Q=null,te=null,he=null,Ie=null,$e=null,wt=null,kt=null}}}const r=new e,s=new n,a=new i,o=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,p=[],x=null,_=!1,y=null,m=null,d=null,g=null,v=null,S=null,R=null,w=new Ye(0,0,0),T=0,P=!1,M=null,E=null,C=null,H=null,B=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,q=0;const Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=q>=1):Y.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=q>=2);let I=null,Z={};const J=t.getParameter(t.SCISSOR_BOX),ae=t.getParameter(t.VIEWPORT),fe=new Pt().fromArray(J),De=new Pt().fromArray(ae);function $(U,ue,Q,te){const he=new Uint8Array(4),Ie=t.createTexture();t.bindTexture(U,Ie),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let $e=0;$e<Q;$e++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,te,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(ue+$e,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return Ie}const re={};re[t.TEXTURE_2D]=$(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=$(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=$(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=$(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),pe(t.DEPTH_TEST),s.setFunc(Nc),Ze(!1),Ae(Lg),pe(t.CULL_FACE),Xe(lr);function pe(U){u[U]!==!0&&(t.enable(U),u[U]=!0)}function ie(U){u[U]!==!1&&(t.disable(U),u[U]=!1)}function k(U,ue){return h[U]!==ue?(t.bindFramebuffer(U,ue),h[U]=ue,U===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ue),U===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function ge(U,ue){let Q=p,te=!1;if(U){Q=f.get(ue),Q===void 0&&(Q=[],f.set(ue,Q));const he=U.textures;if(Q.length!==he.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let Ie=0,$e=he.length;Ie<$e;Ie++)Q[Ie]=t.COLOR_ATTACHMENT0+Ie;Q.length=he.length,te=!0}}else Q[0]!==t.BACK&&(Q[0]=t.BACK,te=!0);te&&t.drawBuffers(Q)}function Pe(U){return x!==U?(t.useProgram(U),x=U,!0):!1}const at={[Lr]:t.FUNC_ADD,[MT]:t.FUNC_SUBTRACT,[wT]:t.FUNC_REVERSE_SUBTRACT};at[bT]=t.MIN,at[TT]=t.MAX;const L={[AT]:t.ZERO,[RT]:t.ONE,[CT]:t.SRC_COLOR,[Nh]:t.SRC_ALPHA,[UT]:t.SRC_ALPHA_SATURATE,[DT]:t.DST_COLOR,[NT]:t.DST_ALPHA,[PT]:t.ONE_MINUS_SRC_COLOR,[Lh]:t.ONE_MINUS_SRC_ALPHA,[IT]:t.ONE_MINUS_DST_COLOR,[LT]:t.ONE_MINUS_DST_ALPHA,[OT]:t.CONSTANT_COLOR,[FT]:t.ONE_MINUS_CONSTANT_COLOR,[kT]:t.CONSTANT_ALPHA,[BT]:t.ONE_MINUS_CONSTANT_ALPHA};function Xe(U,ue,Q,te,he,Ie,$e,wt,kt,Qe){if(U===lr){_===!0&&(ie(t.BLEND),_=!1);return}if(_===!1&&(pe(t.BLEND),_=!0),U!==ET){if(U!==y||Qe!==P){if((m!==Lr||v!==Lr)&&(t.blendEquation(t.FUNC_ADD),m=Lr,v=Lr),Qe)switch(U){case Gs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dg:t.blendFunc(t.ONE,t.ONE);break;case Ig:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ug:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dg:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Ig:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ug:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}d=null,g=null,S=null,R=null,w.set(0,0,0),T=0,y=U,P=Qe}return}he=he||ue,Ie=Ie||Q,$e=$e||te,(ue!==m||he!==v)&&(t.blendEquationSeparate(at[ue],at[he]),m=ue,v=he),(Q!==d||te!==g||Ie!==S||$e!==R)&&(t.blendFuncSeparate(L[Q],L[te],L[Ie],L[$e]),d=Q,g=te,S=Ie,R=$e),(wt.equals(w)===!1||kt!==T)&&(t.blendColor(wt.r,wt.g,wt.b,kt),w.copy(wt),T=kt),y=U,P=!1}function Ve(U,ue){U.side===Yn?ie(t.CULL_FACE):pe(t.CULL_FACE);let Q=U.side===gn;ue&&(Q=!Q),Ze(Q),U.blending===Gs&&U.transparent===!1?Xe(lr):Xe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const te=U.stencilWrite;a.setTest(te),te&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(U){M!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),M=U)}function Ae(U){U!==_T?(pe(t.CULL_FACE),U!==E&&(U===Lg?t.cullFace(t.BACK):U===yT?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ie(t.CULL_FACE),E=U}function Je(U){U!==C&&(K&&t.lineWidth(U),C=U)}function le(U,ue,Q){U?(pe(t.POLYGON_OFFSET_FILL),(H!==ue||B!==Q)&&(t.polygonOffset(ue,Q),H=ue,B=Q)):ie(t.POLYGON_OFFSET_FILL)}function Te(U){U?pe(t.SCISSOR_TEST):ie(t.SCISSOR_TEST)}function N(U){U===void 0&&(U=t.TEXTURE0+X-1),I!==U&&(t.activeTexture(U),I=U)}function b(U,ue,Q){Q===void 0&&(I===null?Q=t.TEXTURE0+X-1:Q=I);let te=Z[Q];te===void 0&&(te={type:void 0,texture:void 0},Z[Q]=te),(te.type!==U||te.texture!==ue)&&(I!==Q&&(t.activeTexture(Q),I=Q),t.bindTexture(U,ue||re[U]),te.type=U,te.texture=ue)}function W(){const U=Z[I];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{t.compressedTexImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{t.compressedTexImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{t.texSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{t.texSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function je(){try{t.texStorage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{t.texStorage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{t.texImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{t.texImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(U){fe.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),fe.copy(U))}function Me(U){De.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),De.copy(U))}function Be(U,ue){let Q=l.get(ue);Q===void 0&&(Q=new WeakMap,l.set(ue,Q));let te=Q.get(U);te===void 0&&(te=t.getUniformBlockIndex(ue,U.name),Q.set(U,te))}function Ge(U,ue){const te=l.get(ue).get(U);o.get(ue)!==te&&(t.uniformBlockBinding(ue,te,U.__bindingPointIndex),o.set(ue,te))}function ht(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},I=null,Z={},h={},f=new WeakMap,p=[],x=null,_=!1,y=null,m=null,d=null,g=null,v=null,S=null,R=null,w=new Ye(0,0,0),T=0,P=!1,M=null,E=null,C=null,H=null,B=null,fe.set(0,0,t.canvas.width,t.canvas.height),De.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:pe,disable:ie,bindFramebuffer:k,drawBuffers:ge,useProgram:Pe,setBlending:Xe,setMaterial:Ve,setFlipSided:Ze,setCullFace:Ae,setLineWidth:Je,setPolygonOffset:le,setScissorTest:Te,activeTexture:N,bindTexture:b,unbindTexture:W,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:Se,texImage3D:qe,updateUBOMapping:Be,uniformBlockBinding:Ge,texStorage2D:je,texStorage3D:ce,texSubImage2D:se,texSubImage3D:Ne,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:Fe,viewport:Me,reset:ht}}function Ax(t,e,n,i){const r=fN(i);switch(n){case cy:return t*e;case dy:return t*e;case hy:return t*e*2;case fy:return t*e/r.components*r.byteLength;case wp:return t*e/r.components*r.byteLength;case py:return t*e*2/r.components*r.byteLength;case bp:return t*e*2/r.components*r.byteLength;case uy:return t*e*3/r.components*r.byteLength;case Jn:return t*e*4/r.components*r.byteLength;case Tp:return t*e*4/r.components*r.byteLength;case $l:case Yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Kl:case Zl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case kh:case jh:return Math.max(t,16)*Math.max(e,8)/4;case Fh:case Bh:return Math.max(t,8)*Math.max(e,8)/2;case zh:case Hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Vh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ef:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case tf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case nf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case rf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Jl:case sf:case af:return Math.ceil(t/4)*Math.ceil(e/4)*16;case my:case of:return Math.ceil(t/4)*Math.ceil(e/4)*8;case lf:case cf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function fN(t){switch(t){case Ni:case ay:return{byteLength:1,components:1};case Eo:case oy:case Io:return{byteLength:2,components:1};case Ep:case Mp:return{byteLength:2,components:4};case Jr:case Sp:case wi:return{byteLength:4,components:1};case ly:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function pN(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ke,h=new WeakMap;let f;const p=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,b){return x?new OffscreenCanvas(N,b):Mo("canvas")}function y(N,b,W){let ee=1;const ne=Te(N);if((ne.width>W||ne.height>W)&&(ee=W/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const se=Math.floor(ee*ne.width),Ne=Math.floor(ee*ne.height);f===void 0&&(f=_(se,Ne));const ve=b?_(se,Ne):f;return ve.width=se,ve.height=Ne,ve.getContext("2d").drawImage(N,0,0,se,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+se+"x"+Ne+")."),ve}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),N;return N}function m(N){return N.generateMipmaps&&N.minFilter!==Un&&N.minFilter!==Kn}function d(N){t.generateMipmap(N)}function g(N,b,W,ee,ne=!1){if(N!==null){if(t[N]!==void 0)return t[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=b;if(b===t.RED&&(W===t.FLOAT&&(se=t.R32F),W===t.HALF_FLOAT&&(se=t.R16F),W===t.UNSIGNED_BYTE&&(se=t.R8)),b===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(se=t.R8UI),W===t.UNSIGNED_SHORT&&(se=t.R16UI),W===t.UNSIGNED_INT&&(se=t.R32UI),W===t.BYTE&&(se=t.R8I),W===t.SHORT&&(se=t.R16I),W===t.INT&&(se=t.R32I)),b===t.RG&&(W===t.FLOAT&&(se=t.RG32F),W===t.HALF_FLOAT&&(se=t.RG16F),W===t.UNSIGNED_BYTE&&(se=t.RG8)),b===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(se=t.RG8UI),W===t.UNSIGNED_SHORT&&(se=t.RG16UI),W===t.UNSIGNED_INT&&(se=t.RG32UI),W===t.BYTE&&(se=t.RG8I),W===t.SHORT&&(se=t.RG16I),W===t.INT&&(se=t.RG32I)),b===t.RGB&&W===t.UNSIGNED_INT_5_9_9_9_REV&&(se=t.RGB9_E5),b===t.RGBA){const Ne=ne?Lc:it.getTransfer(ee);W===t.FLOAT&&(se=t.RGBA32F),W===t.HALF_FLOAT&&(se=t.RGBA16F),W===t.UNSIGNED_BYTE&&(se=Ne===ct?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(N,b){let W;return N?b===null||b===Jr||b===ra?W=t.DEPTH24_STENCIL8:b===wi?W=t.DEPTH32F_STENCIL8:b===Eo&&(W=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jr||b===ra?W=t.DEPTH_COMPONENT24:b===wi?W=t.DEPTH_COMPONENT32F:b===Eo&&(W=t.DEPTH_COMPONENT16),W}function S(N,b){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Un&&N.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function R(N){const b=N.target;b.removeEventListener("dispose",R),T(b),b.isVideoTexture&&h.delete(b)}function w(N){const b=N.target;b.removeEventListener("dispose",w),M(b)}function T(N){const b=i.get(N);if(b.__webglInit===void 0)return;const W=N.source,ee=p.get(W);if(ee){const ne=ee[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&P(N),Object.keys(ee).length===0&&p.delete(W)}i.remove(N)}function P(N){const b=i.get(N);t.deleteTexture(b.__webglTexture);const W=N.source,ee=p.get(W);delete ee[b.__cacheKey],a.memory.textures--}function M(N){const b=i.get(N);if(N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ne=0;ne<b.__webglFramebuffer[ee].length;ne++)t.deleteFramebuffer(b.__webglFramebuffer[ee][ne]);else t.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)t.deleteFramebuffer(b.__webglFramebuffer[ee]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=N.textures;for(let ee=0,ne=W.length;ee<ne;ee++){const se=i.get(W[ee]);se.__webglTexture&&(t.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(W[ee])}i.remove(N)}let E=0;function C(){E=0}function H(){const N=E;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),E+=1,N}function B(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function X(N,b){const W=i.get(N);if(N.isVideoTexture&&Je(N),N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){const ee=N.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(W,N,b);return}}n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+b)}function K(N,b){const W=i.get(N);if(N.version>0&&W.__version!==N.version){De(W,N,b);return}n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+b)}function q(N,b){const W=i.get(N);if(N.version>0&&W.__version!==N.version){De(W,N,b);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+b)}function Y(N,b){const W=i.get(N);if(N.version>0&&W.__version!==N.version){$(W,N,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+b)}const I={[Uh]:t.REPEAT,[kr]:t.CLAMP_TO_EDGE,[Oh]:t.MIRRORED_REPEAT},Z={[Un]:t.NEAREST,[nA]:t.NEAREST_MIPMAP_NEAREST,[il]:t.NEAREST_MIPMAP_LINEAR,[Kn]:t.LINEAR,[Ju]:t.LINEAR_MIPMAP_NEAREST,[Br]:t.LINEAR_MIPMAP_LINEAR},J={[aA]:t.NEVER,[hA]:t.ALWAYS,[oA]:t.LESS,[xy]:t.LEQUAL,[lA]:t.EQUAL,[dA]:t.GEQUAL,[cA]:t.GREATER,[uA]:t.NOTEQUAL};function ae(N,b){if(b.type===wi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===Ju||b.magFilter===il||b.magFilter===Br||b.minFilter===Kn||b.minFilter===Ju||b.minFilter===il||b.minFilter===Br)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,I[b.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,I[b.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,I[b.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,Z[b.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Un||b.minFilter!==il&&b.minFilter!==Br||b.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function fe(N,b){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",R));const ee=b.source;let ne=p.get(ee);ne===void 0&&(ne={},p.set(ee,ne));const se=B(b);if(se!==N.__cacheKey){ne[se]===void 0&&(ne[se]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[se].usedTimes++;const Ne=ne[N.__cacheKey];Ne!==void 0&&(ne[N.__cacheKey].usedTimes--,Ne.usedTimes===0&&P(b)),N.__cacheKey=se,N.__webglTexture=ne[se].texture}return W}function De(N,b,W){let ee=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=t.TEXTURE_3D);const ne=fe(N,b),se=b.source;n.bindTexture(ee,N.__webglTexture,t.TEXTURE0+W);const Ne=i.get(se);if(se.version!==Ne.__version||ne===!0){n.activeTexture(t.TEXTURE0+W);const ve=it.getPrimaries(it.workingColorSpace),Ee=b.colorSpace===$i?null:it.getPrimaries(b.colorSpace),je=b.colorSpace===$i||ve===Ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ce=y(b.image,!1,r.maxTextureSize);ce=le(b,ce);const Se=s.convert(b.format,b.colorSpace),qe=s.convert(b.type);let Fe=g(b.internalFormat,Se,qe,b.colorSpace,b.isVideoTexture);ae(ee,b);let Me;const Be=b.mipmaps,Ge=b.isVideoTexture!==!0,ht=Ne.__version===void 0||ne===!0,U=se.dataReady,ue=S(b,ce);if(b.isDepthTexture)Fe=v(b.format===sa,b.type),ht&&(Ge?n.texStorage2D(t.TEXTURE_2D,1,Fe,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,Fe,ce.width,ce.height,0,Se,qe,null));else if(b.isDataTexture)if(Be.length>0){Ge&&ht&&n.texStorage2D(t.TEXTURE_2D,ue,Fe,Be[0].width,Be[0].height);for(let Q=0,te=Be.length;Q<te;Q++)Me=Be[Q],Ge?U&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,Me.width,Me.height,Se,qe,Me.data):n.texImage2D(t.TEXTURE_2D,Q,Fe,Me.width,Me.height,0,Se,qe,Me.data);b.generateMipmaps=!1}else Ge?(ht&&n.texStorage2D(t.TEXTURE_2D,ue,Fe,ce.width,ce.height),U&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ce.width,ce.height,Se,qe,ce.data)):n.texImage2D(t.TEXTURE_2D,0,Fe,ce.width,ce.height,0,Se,qe,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ge&&ht&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,Fe,Be[0].width,Be[0].height,ce.depth);for(let Q=0,te=Be.length;Q<te;Q++)if(Me=Be[Q],b.format!==Jn)if(Se!==null)if(Ge){if(U)if(b.layerUpdates.size>0){const he=Ax(Me.width,Me.height,b.format,b.type);for(const Ie of b.layerUpdates){const $e=Me.data.subarray(Ie*he/Me.data.BYTES_PER_ELEMENT,(Ie+1)*he/Me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,Ie,Me.width,Me.height,1,Se,$e,0,0)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,Me.width,Me.height,ce.depth,Se,Me.data,0,0)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Q,Fe,Me.width,Me.height,ce.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?U&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,Me.width,Me.height,ce.depth,Se,qe,Me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Q,Fe,Me.width,Me.height,ce.depth,0,Se,qe,Me.data)}else{Ge&&ht&&n.texStorage2D(t.TEXTURE_2D,ue,Fe,Be[0].width,Be[0].height);for(let Q=0,te=Be.length;Q<te;Q++)Me=Be[Q],b.format!==Jn?Se!==null?Ge?U&&n.compressedTexSubImage2D(t.TEXTURE_2D,Q,0,0,Me.width,Me.height,Se,Me.data):n.compressedTexImage2D(t.TEXTURE_2D,Q,Fe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?U&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,Me.width,Me.height,Se,qe,Me.data):n.texImage2D(t.TEXTURE_2D,Q,Fe,Me.width,Me.height,0,Se,qe,Me.data)}else if(b.isDataArrayTexture)if(Ge){if(ht&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,Fe,ce.width,ce.height,ce.depth),U)if(b.layerUpdates.size>0){const Q=Ax(ce.width,ce.height,b.format,b.type);for(const te of b.layerUpdates){const he=ce.data.subarray(te*Q/ce.data.BYTES_PER_ELEMENT,(te+1)*Q/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,Se,qe,he)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,qe,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Fe,ce.width,ce.height,ce.depth,0,Se,qe,ce.data);else if(b.isData3DTexture)Ge?(ht&&n.texStorage3D(t.TEXTURE_3D,ue,Fe,ce.width,ce.height,ce.depth),U&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,qe,ce.data)):n.texImage3D(t.TEXTURE_3D,0,Fe,ce.width,ce.height,ce.depth,0,Se,qe,ce.data);else if(b.isFramebufferTexture){if(ht)if(Ge)n.texStorage2D(t.TEXTURE_2D,ue,Fe,ce.width,ce.height);else{let Q=ce.width,te=ce.height;for(let he=0;he<ue;he++)n.texImage2D(t.TEXTURE_2D,he,Fe,Q,te,0,Se,qe,null),Q>>=1,te>>=1}}else if(Be.length>0){if(Ge&&ht){const Q=Te(Be[0]);n.texStorage2D(t.TEXTURE_2D,ue,Fe,Q.width,Q.height)}for(let Q=0,te=Be.length;Q<te;Q++)Me=Be[Q],Ge?U&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,Se,qe,Me):n.texImage2D(t.TEXTURE_2D,Q,Fe,Se,qe,Me);b.generateMipmaps=!1}else if(Ge){if(ht){const Q=Te(ce);n.texStorage2D(t.TEXTURE_2D,ue,Fe,Q.width,Q.height)}U&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,qe,ce)}else n.texImage2D(t.TEXTURE_2D,0,Fe,Se,qe,ce);m(b)&&d(ee),Ne.__version=se.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function $(N,b,W){if(b.image.length!==6)return;const ee=fe(N,b),ne=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+W);const se=i.get(ne);if(ne.version!==se.__version||ee===!0){n.activeTexture(t.TEXTURE0+W);const Ne=it.getPrimaries(it.workingColorSpace),ve=b.colorSpace===$i?null:it.getPrimaries(b.colorSpace),Ee=b.colorSpace===$i||Ne===ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const je=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let te=0;te<6;te++)!je&&!ce?Se[te]=y(b.image[te],!0,r.maxCubemapSize):Se[te]=ce?b.image[te].image:b.image[te],Se[te]=le(b,Se[te]);const qe=Se[0],Fe=s.convert(b.format,b.colorSpace),Me=s.convert(b.type),Be=g(b.internalFormat,Fe,Me,b.colorSpace),Ge=b.isVideoTexture!==!0,ht=se.__version===void 0||ee===!0,U=ne.dataReady;let ue=S(b,qe);ae(t.TEXTURE_CUBE_MAP,b);let Q;if(je){Ge&&ht&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ue,Be,qe.width,qe.height);for(let te=0;te<6;te++){Q=Se[te].mipmaps;for(let he=0;he<Q.length;he++){const Ie=Q[he];b.format!==Jn?Fe!==null?Ge?U&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he,0,0,Ie.width,Ie.height,Fe,Ie.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he,Be,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he,0,0,Ie.width,Ie.height,Fe,Me,Ie.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he,Be,Ie.width,Ie.height,0,Fe,Me,Ie.data)}}}else{if(Q=b.mipmaps,Ge&&ht){Q.length>0&&ue++;const te=Te(Se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ue,Be,te.width,te.height)}for(let te=0;te<6;te++)if(ce){Ge?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Se[te].width,Se[te].height,Fe,Me,Se[te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Be,Se[te].width,Se[te].height,0,Fe,Me,Se[te].data);for(let he=0;he<Q.length;he++){const $e=Q[he].image[te].image;Ge?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he+1,0,0,$e.width,$e.height,Fe,Me,$e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he+1,Be,$e.width,$e.height,0,Fe,Me,$e.data)}}else{Ge?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Fe,Me,Se[te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Be,Fe,Me,Se[te]);for(let he=0;he<Q.length;he++){const Ie=Q[he];Ge?U&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he+1,0,0,Fe,Me,Ie.image[te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,he+1,Be,Fe,Me,Ie.image[te])}}}m(b)&&d(t.TEXTURE_CUBE_MAP),se.__version=ne.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function re(N,b,W,ee,ne,se){const Ne=s.convert(W.format,W.colorSpace),ve=s.convert(W.type),Ee=g(W.internalFormat,Ne,ve,W.colorSpace);if(!i.get(b).__hasExternalTextures){const ce=Math.max(1,b.width>>se),Se=Math.max(1,b.height>>se);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,se,Ee,ce,Se,b.depth,0,Ne,ve,null):n.texImage2D(ne,se,Ee,ce,Se,0,Ne,ve,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),Ae(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,ne,i.get(W).__webglTexture,0,Ze(b)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,ne,i.get(W).__webglTexture,se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function pe(N,b,W){if(t.bindRenderbuffer(t.RENDERBUFFER,N),b.depthBuffer){const ee=b.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,se=v(b.stencilBuffer,ne),Ne=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=Ze(b);Ae(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ve,se,b.width,b.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,ve,se,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,se,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ne,t.RENDERBUFFER,N)}else{const ee=b.textures;for(let ne=0;ne<ee.length;ne++){const se=ee[ne],Ne=s.convert(se.format,se.colorSpace),ve=s.convert(se.type),Ee=g(se.internalFormat,Ne,ve,se.colorSpace),je=Ze(b);W&&Ae(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,je,Ee,b.width,b.height):Ae(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,je,Ee,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Ee,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ie(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);const ee=i.get(b.depthTexture).__webglTexture,ne=Ze(b);if(b.depthTexture.format===Ws)Ae(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ee,0);else if(b.depthTexture.format===sa)Ae(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function k(N){const b=i.get(N),W=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const ee=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=ee}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ie(b.__webglFramebuffer,N)}else if(W){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=t.createRenderbuffer(),pe(b.__webglDepthbuffer[ee],N,!1);else{const ne=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,se)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),pe(b.__webglDepthbuffer,N,!1);else{const ee=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,ne)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ge(N,b,W){const ee=i.get(N);b!==void 0&&re(ee.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&k(N)}function Pe(N){const b=N.texture,W=i.get(N),ee=i.get(b);N.addEventListener("dispose",w);const ne=N.textures,se=N.isWebGLCubeRenderTarget===!0,Ne=ne.length>1;if(Ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=b.version,a.memory.textures++),se){W.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)W.__webglFramebuffer[ve][Ee]=t.createFramebuffer()}else W.__webglFramebuffer[ve]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)W.__webglFramebuffer[ve]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(Ne)for(let ve=0,Ee=ne.length;ve<Ee;ve++){const je=i.get(ne[ve]);je.__webglTexture===void 0&&(je.__webglTexture=t.createTexture(),a.memory.textures++)}if(N.samples>0&&Ae(N)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ve=0;ve<ne.length;ve++){const Ee=ne[ve];W.__webglColorRenderbuffer[ve]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[ve]);const je=s.convert(Ee.format,Ee.colorSpace),ce=s.convert(Ee.type),Se=g(Ee.internalFormat,je,ce,Ee.colorSpace,N.isXRRenderTarget===!0),qe=Ze(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,qe,Se,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,W.__webglColorRenderbuffer[ve])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),pe(W.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(se){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),ae(t.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)re(W.__webglFramebuffer[ve][Ee],N,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else re(W.__webglFramebuffer[ve],N,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(b)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ne){for(let ve=0,Ee=ne.length;ve<Ee;ve++){const je=ne[ve],ce=i.get(je);n.bindTexture(t.TEXTURE_2D,ce.__webglTexture),ae(t.TEXTURE_2D,je),re(W.__webglFramebuffer,N,je,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,0),m(je)&&d(t.TEXTURE_2D)}n.unbindTexture()}else{let ve=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ve=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ve,ee.__webglTexture),ae(ve,b),b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)re(W.__webglFramebuffer[Ee],N,b,t.COLOR_ATTACHMENT0,ve,Ee);else re(W.__webglFramebuffer,N,b,t.COLOR_ATTACHMENT0,ve,0);m(b)&&d(ve),n.unbindTexture()}N.depthBuffer&&k(N)}function at(N){const b=N.textures;for(let W=0,ee=b.length;W<ee;W++){const ne=b[W];if(m(ne)){const se=N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Ne=i.get(ne).__webglTexture;n.bindTexture(se,Ne),d(se),n.unbindTexture()}}}const L=[],Xe=[];function Ve(N){if(N.samples>0){if(Ae(N)===!1){const b=N.textures,W=N.width,ee=N.height;let ne=t.COLOR_BUFFER_BIT;const se=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ne=i.get(N),ve=b.length>1;if(ve)for(let Ee=0;Ee<b.length;Ee++)n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ee=0;Ee<b.length;Ee++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),ve){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ee]);const je=i.get(b[Ee]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,je,0)}t.blitFramebuffer(0,0,W,ee,0,0,W,ee,ne,t.NEAREST),l===!0&&(L.length=0,Xe.length=0,L.push(t.COLOR_ATTACHMENT0+Ee),N.depthBuffer&&N.resolveDepthBuffer===!1&&(L.push(se),Xe.push(se),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Xe)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<b.length;Ee++){n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ee]);const je=i.get(b[Ee]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.TEXTURE_2D,je,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const b=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Ze(N){return Math.min(r.maxSamples,N.samples)}function Ae(N){const b=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(N){const b=a.render.frame;h.get(N)!==b&&(h.set(N,b),N.update())}function le(N,b){const W=N.colorSpace,ee=N.format,ne=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Sr&&W!==$i&&(it.getTransfer(W)===ct?(ee!==Jn||ne!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Te(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=C,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=q,this.setTextureCube=Y,this.rebindTextures=ge,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ae}function mN(t,e){function n(i,r=$i){let s;const a=it.getTransfer(r);if(i===Ni)return t.UNSIGNED_BYTE;if(i===Ep)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Mp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ly)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ay)return t.BYTE;if(i===oy)return t.SHORT;if(i===Eo)return t.UNSIGNED_SHORT;if(i===Sp)return t.INT;if(i===Jr)return t.UNSIGNED_INT;if(i===wi)return t.FLOAT;if(i===Io)return t.HALF_FLOAT;if(i===cy)return t.ALPHA;if(i===uy)return t.RGB;if(i===Jn)return t.RGBA;if(i===dy)return t.LUMINANCE;if(i===hy)return t.LUMINANCE_ALPHA;if(i===Ws)return t.DEPTH_COMPONENT;if(i===sa)return t.DEPTH_STENCIL;if(i===fy)return t.RED;if(i===wp)return t.RED_INTEGER;if(i===py)return t.RG;if(i===bp)return t.RG_INTEGER;if(i===Tp)return t.RGBA_INTEGER;if(i===$l||i===Yl||i===Kl||i===Zl)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===kh||i===Bh||i===jh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===Hh||i===Vh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zh||i===Hh)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Wh||i===Xh||i===qh||i===$h||i===Yh||i===Kh||i===Zh||i===Jh||i===Qh||i===ef||i===tf||i===nf||i===rf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$h)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ef)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tf)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nf)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rf)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===sf||i===af)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Jl)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===af)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===my||i===of||i===lf||i===cf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Jl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===of)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class gN extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class za extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xN={type:"move"};class wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new za,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new za,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new za,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const y of e.hand.values()){const m=n.getJointPose(y,i),d=this._getHandJoint(u,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],p=h.position.distanceTo(f.position),x=.02,_=.005;u.inputState.pinching&&p>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xN)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new za;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const vN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_N=`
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

}`;class yN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new rn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new pr({vertexShader:vN,fragmentShader:_N,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Qn(new du(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SN extends is{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,h=null,f=null,p=null,x=null,_=null;const y=new yN,m=n.getContextAttributes();let d=null,g=null;const v=[],S=[],R=new ke;let w=null;const T=new Dn;T.layers.enable(1),T.viewport=new Pt;const P=new Dn;P.layers.enable(2),P.viewport=new Pt;const M=[T,P],E=new gN;E.layers.enable(1),E.layers.enable(2);let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=v[$];return re===void 0&&(re=new wd,v[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=v[$];return re===void 0&&(re=new wd,v[$]=re),re.getGripSpace()},this.getHand=function($){let re=v[$];return re===void 0&&(re=new wd,v[$]=re),re.getHandSpace()};function B($){const re=S.indexOf($.inputSource);if(re===-1)return;const pe=v[re];pe!==void 0&&(pe.update($.inputSource,$.frame,u||a),pe.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",K);for(let $=0;$<v.length;$++){const re=S[$];re!==null&&(S[$]=null,v[$].disconnect(re))}C=null,H=null,y.reset(),e.setRenderTarget(d),x=null,p=null,f=null,r=null,g=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",X),r.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),g=new Qr(x.framebufferWidth,x.framebufferHeight,{format:Jn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,pe=null,ie=null;m.depth&&(ie=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=m.stencil?sa:Ws,pe=m.stencil?ra:Jr);const k={colorFormat:n.RGBA8,depthFormat:ie,scaleFactor:s};f=new XRWebGLBinding(r,n),p=f.createProjectionLayer(k),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new Qr(p.textureWidth,p.textureHeight,{format:Jn,type:Ni,depthTexture:new Py(p.textureWidth,p.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K($){for(let re=0;re<$.removed.length;re++){const pe=$.removed[re],ie=S.indexOf(pe);ie>=0&&(S[ie]=null,v[ie].disconnect(pe))}for(let re=0;re<$.added.length;re++){const pe=$.added[re];let ie=S.indexOf(pe);if(ie===-1){for(let ge=0;ge<v.length;ge++)if(ge>=S.length){S.push(pe),ie=ge;break}else if(S[ge]===null){S[ge]=pe,ie=ge;break}if(ie===-1)break}const k=v[ie];k&&k.connect(pe)}}const q=new z,Y=new z;function I($,re,pe){q.setFromMatrixPosition(re.matrixWorld),Y.setFromMatrixPosition(pe.matrixWorld);const ie=q.distanceTo(Y),k=re.projectionMatrix.elements,ge=pe.projectionMatrix.elements,Pe=k[14]/(k[10]-1),at=k[14]/(k[10]+1),L=(k[9]+1)/k[5],Xe=(k[9]-1)/k[5],Ve=(k[8]-1)/k[0],Ze=(ge[8]+1)/ge[0],Ae=Pe*Ve,Je=Pe*Ze,le=ie/(-Ve+Ze),Te=le*-Ve;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Te),$.translateZ(le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),k[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const N=Pe+le,b=at+le,W=Ae-Te,ee=Je+(ie-Te),ne=L*at/b*N,se=Xe*at/b*N;$.projectionMatrix.makePerspective(W,ee,ne,se,N,b),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Z($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let re=$.near,pe=$.far;y.texture!==null&&(y.depthNear>0&&(re=y.depthNear),y.depthFar>0&&(pe=y.depthFar)),E.near=P.near=T.near=re,E.far=P.far=T.far=pe,(C!==E.near||H!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,H=E.far);const ie=$.parent,k=E.cameras;Z(E,ie);for(let ge=0;ge<k.length;ge++)Z(k[ge],ie);k.length===2?I(E,T,P):E.projectionMatrix.copy(T.projectionMatrix),J($,E,ie)};function J($,re,pe){pe===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(pe.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=uf*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let ae=null;function fe($,re){if(h=re.getViewerPose(u||a),_=re,h!==null){const pe=h.views;x!==null&&(e.setRenderTargetFramebuffer(g,x.framebuffer),e.setRenderTarget(g));let ie=!1;pe.length!==E.cameras.length&&(E.cameras.length=0,ie=!0);for(let ge=0;ge<pe.length;ge++){const Pe=pe[ge];let at=null;if(x!==null)at=x.getViewport(Pe);else{const Xe=f.getViewSubImage(p,Pe);at=Xe.viewport,ge===0&&(e.setRenderTargetTextures(g,Xe.colorTexture,p.ignoreDepthValues?void 0:Xe.depthStencilTexture),e.setRenderTarget(g))}let L=M[ge];L===void 0&&(L=new Dn,L.layers.enable(ge),L.viewport=new Pt,M[ge]=L),L.matrix.fromArray(Pe.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(Pe.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(at.x,at.y,at.width,at.height),ge===0&&(E.matrix.copy(L.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ie===!0&&E.cameras.push(L)}const k=r.enabledFeatures;if(k&&k.includes("depth-sensing")){const ge=f.getDepthInformation(pe[0]);ge&&ge.isValid&&ge.texture&&y.init(e,ge,r.renderState)}}for(let pe=0;pe<v.length;pe++){const ie=S[pe],k=v[pe];ie!==null&&k!==void 0&&k.update(ie,re,u||a)}ae&&ae($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),_=null}const De=new Ry;De.setAnimationLoop(fe),this.setAnimationLoop=function($){ae=$},this.dispose=function(){}}}const Rr=new hi,EN=new St;function MN(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,by(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,g,v,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&x(m,d,S)):d.isMeshMatcapMaterial?(s(m,d),_(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),y(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,g,v):d.isSpriteMaterial?u(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===gn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===gn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const g=e.get(d),v=g.envMap,S=g.envMapRotation;v&&(m.envMap.value=v,Rr.copy(S),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),m.envMapRotation.value.setFromMatrix4(EN.makeRotationFromEuler(Rr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,g,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*g,m.scale.value=v*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function x(m,d,g){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const g=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wN(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,v){const S=v.program;i.uniformBlockBinding(g,S)}function u(g,v){let S=r[g.id];S===void 0&&(_(g),S=h(g),r[g.id]=S,g.addEventListener("dispose",m));const R=v.program;i.updateUBOMapping(g,R);const w=e.render.frame;s[g.id]!==w&&(p(g),s[g.id]=w)}function h(g){const v=f();g.__bindingPointIndex=v;const S=t.createBuffer(),R=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,R,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,S),S}function f(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(g){const v=r[g.id],S=g.uniforms,R=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let w=0,T=S.length;w<T;w++){const P=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,E=P.length;M<E;M++){const C=P[M];if(x(C,w,M,R)===!0){const H=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let X=0;for(let K=0;K<B.length;K++){const q=B[K],Y=y(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,t.bufferSubData(t.UNIFORM_BUFFER,H+X,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,X),X+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,H,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(g,v,S,R){const w=g.value,T=v+"_"+S;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const P=R[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return R[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function _(g){const v=g.uniforms;let S=0;const R=16;for(let T=0,P=v.length;T<P;T++){const M=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,C=M.length;E<C;E++){const H=M[E],B=Array.isArray(H.value)?H.value:[H.value];for(let X=0,K=B.length;X<K;X++){const q=B[X],Y=y(q),I=S%R,Z=I%Y.boundary,J=I+Z;S+=Z,J!==0&&R-J<Y.storage&&(S+=R-J),H.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=Y.storage}}}const w=S%R;return w>0&&(S+=R-w),g.__size=S,g.__cache={},this}function y(g){const v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function m(g){const v=g.target;v.removeEventListener("dispose",m);const S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),t.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(const g in r)t.deleteBuffer(r[g]);a=[],r={},s={}}return{bind:l,update:u,dispose:d}}class bN{constructor(e={}){const{canvas:n=mA(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=new Uint32Array(4),_=new Int32Array(4);let y=null,m=null;const d=[],g=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qn,this.toneMapping=cr,this.toneMappingExposure=1;const v=this;let S=!1,R=0,w=0,T=null,P=-1,M=null;const E=new Pt,C=new Pt;let H=null;const B=new Ye(0);let X=0,K=n.width,q=n.height,Y=1,I=null,Z=null;const J=new Pt(0,0,K,q),ae=new Pt(0,0,K,q);let fe=!1;const De=new Pp;let $=!1,re=!1;const pe=new St,ie=new z,k=new Pt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function at(){return T===null?Y:1}let L=i;function Xe(A,F){return n.getContext(A,F)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${yp}`),n.addEventListener("webglcontextlost",Q,!1),n.addEventListener("webglcontextrestored",te,!1),n.addEventListener("webglcontextcreationerror",he,!1),L===null){const F="webgl2";if(L=Xe(F,A),L===null)throw Xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ve,Ze,Ae,Je,le,Te,N,b,W,ee,ne,se,Ne,ve,Ee,je,ce,Se,qe,Fe,Me,Be,Ge,ht;function U(){Ve=new NC(L),Ve.init(),Be=new mN(L,Ve),Ze=new bC(L,Ve,e,Be),Ae=new hN(L),Je=new IC(L),le=new JP,Te=new pN(L,Ve,Ae,le,Ze,Be,Je),N=new AC(v),b=new PC(v),W=new zA(L),Ge=new MC(L,W),ee=new LC(L,W,Je,Ge),ne=new OC(L,ee,W,Je),qe=new UC(L,Ze,Te),je=new TC(le),se=new ZP(v,N,b,Ve,Ze,Ge,je),Ne=new MN(v,le),ve=new eN,Ee=new aN(Ve),Se=new EC(v,N,b,Ae,ne,p,l),ce=new dN(v,ne,Ze),ht=new wN(L,Je,Ze,Ae),Fe=new wC(L,Ve,Je),Me=new DC(L,Ve,Je),Je.programs=se.programs,v.capabilities=Ze,v.extensions=Ve,v.properties=le,v.renderLists=ve,v.shadowMap=ce,v.state=Ae,v.info=Je}U();const ue=new SN(v,L);this.xr=ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(K,q,!1))},this.getSize=function(A){return A.set(K,q)},this.setSize=function(A,F,V=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,q=F,n.width=Math.floor(A*Y),n.height=Math.floor(F*Y),V===!0&&(n.style.width=A+"px",n.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(K*Y,q*Y).floor()},this.setDrawingBufferSize=function(A,F,V){K=A,q=F,Y=V,n.width=Math.floor(A*V),n.height=Math.floor(F*V),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,F,V,G){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,F,V,G),Ae.viewport(E.copy(J).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,F,V,G){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,F,V,G),Ae.scissor(C.copy(ae).multiplyScalar(Y).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){Ae.setScissorTest(fe=A)},this.setOpaqueSort=function(A){I=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(A=!0,F=!0,V=!0){let G=0;if(A){let j=!1;if(T!==null){const de=T.texture.format;j=de===Tp||de===bp||de===wp}if(j){const de=T.texture.type,_e=de===Ni||de===Jr||de===Eo||de===ra||de===Ep||de===Mp,we=Se.getClearColor(),be=Se.getClearAlpha(),Ue=we.r,Oe=we.g,Re=we.b;_e?(x[0]=Ue,x[1]=Oe,x[2]=Re,x[3]=be,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=Ue,_[1]=Oe,_[2]=Re,_[3]=be,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Q,!1),n.removeEventListener("webglcontextrestored",te,!1),n.removeEventListener("webglcontextcreationerror",he,!1),ve.dispose(),Ee.dispose(),le.dispose(),N.dispose(),b.dispose(),ne.dispose(),Ge.dispose(),ht.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ii),ue.removeEventListener("sessionend",Ip),Er.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=Je.autoReset,F=ce.enabled,V=ce.autoUpdate,G=ce.needsUpdate,j=ce.type;U(),Je.autoReset=A,ce.enabled=F,ce.autoUpdate=V,ce.needsUpdate=G,ce.type=j}function he(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ie(A){const F=A.target;F.removeEventListener("dispose",Ie),$e(F)}function $e(A){wt(A),le.remove(A)}function wt(A){const F=le.get(A).programs;F!==void 0&&(F.forEach(function(V){se.releaseProgram(V)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,V,G,j,de){F===null&&(F=ge);const _e=j.isMesh&&j.matrixWorld.determinant()<0,we=ky(A,F,V,G,j);Ae.setMaterial(G,_e);let be=V.index,Ue=1;if(G.wireframe===!0){if(be=ee.getWireframeAttribute(V),be===void 0)return;Ue=2}const Oe=V.drawRange,Re=V.attributes.position;let et=Oe.start*Ue,vt=(Oe.start+Oe.count)*Ue;de!==null&&(et=Math.max(et,de.start*Ue),vt=Math.min(vt,(de.start+de.count)*Ue)),be!==null?(et=Math.max(et,0),vt=Math.min(vt,be.count)):Re!=null&&(et=Math.max(et,0),vt=Math.min(vt,Re.count));const _t=vt-et;if(_t<0||_t===1/0)return;Ge.setup(j,G,we,V,be);let xn,tt=Fe;if(be!==null&&(xn=W.get(be),tt=Me,tt.setIndex(xn)),j.isMesh)G.wireframe===!0?(Ae.setLineWidth(G.wireframeLinewidth*at()),tt.setMode(L.LINES)):tt.setMode(L.TRIANGLES);else if(j.isLine){let Ce=G.linewidth;Ce===void 0&&(Ce=1),Ae.setLineWidth(Ce*at()),j.isLineSegments?tt.setMode(L.LINES):j.isLineLoop?tt.setMode(L.LINE_LOOP):tt.setMode(L.LINE_STRIP)}else j.isPoints?tt.setMode(L.POINTS):j.isSprite&&tt.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)tt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))tt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ce=j._multiDrawStarts,Bt=j._multiDrawCounts,nt=j._multiDrawCount,jn=be?W.get(be).bytesPerElement:1,rs=le.get(G).currentProgram.getUniforms();for(let vn=0;vn<nt;vn++)rs.setValue(L,"_gl_DrawID",vn),tt.render(Ce[vn]/jn,Bt[vn])}else if(j.isInstancedMesh)tt.renderInstances(et,_t,j.count);else if(V.isInstancedBufferGeometry){const Ce=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Bt=Math.min(V.instanceCount,Ce);tt.renderInstances(et,_t,Bt)}else tt.render(et,_t)};function kt(A,F,V){A.transparent===!0&&A.side===Yn&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,ko(A,F,V),A.side=fr,A.needsUpdate=!0,ko(A,F,V),A.side=Yn):ko(A,F,V)}this.compile=function(A,F,V=null){V===null&&(V=A),m=Ee.get(V),m.init(F),g.push(m),V.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),A!==V&&A.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const G=new Set;return A.traverse(function(j){const de=j.material;if(de)if(Array.isArray(de))for(let _e=0;_e<de.length;_e++){const we=de[_e];kt(we,V,j),G.add(we)}else kt(de,V,j),G.add(de)}),g.pop(),m=null,G},this.compileAsync=function(A,F,V=null){const G=this.compile(A,F,V);return new Promise(j=>{function de(){if(G.forEach(function(_e){le.get(_e).currentProgram.isReady()&&G.delete(_e)}),G.size===0){j(A);return}setTimeout(de,10)}Ve.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Qe=null;function fi(A){Qe&&Qe(A)}function ii(){Er.stop()}function Ip(){Er.start()}const Er=new Ry;Er.setAnimationLoop(fi),typeof self<"u"&&Er.setContext(self),this.setAnimationLoop=function(A){Qe=A,ue.setAnimationLoop(A),A===null?Er.stop():Er.start()},ue.addEventListener("sessionstart",ii),ue.addEventListener("sessionend",Ip),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(F),F=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,T),m=Ee.get(A,g.length),m.init(F),g.push(m),pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),De.setFromProjectionMatrix(pe),re=this.localClippingEnabled,$=je.init(this.clippingPlanes,re),y=ve.get(A,d.length),y.init(),d.push(y),ue.enabled===!0&&ue.isPresenting===!0){const de=v.xr.getDepthSensingMesh();de!==null&&fu(de,F,-1/0,v.sortObjects)}fu(A,F,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(I,Z),Pe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Pe&&Se.addToRenderList(y,A),this.info.render.frame++,$===!0&&je.beginShadows();const V=m.state.shadowsArray;ce.render(V,A,F),$===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=y.opaque,j=y.transmissive;if(m.setupLights(),F.isArrayCamera){const de=F.cameras;if(j.length>0)for(let _e=0,we=de.length;_e<we;_e++){const be=de[_e];Op(G,j,A,be)}Pe&&Se.render(A);for(let _e=0,we=de.length;_e<we;_e++){const be=de[_e];Up(y,A,be,be.viewport)}}else j.length>0&&Op(G,j,A,F),Pe&&Se.render(A),Up(y,A,F);T!==null&&(Te.updateMultisampleRenderTarget(T),Te.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(v,A,F),Ge.resetDefaultState(),P=-1,M=null,g.pop(),g.length>0?(m=g[g.length-1],$===!0&&je.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function fu(A,F,V,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||De.intersectsSprite(A)){G&&k.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);const _e=ne.update(A),we=A.material;we.visible&&y.push(A,_e,we,V,k.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||De.intersectsObject(A))){const _e=ne.update(A),we=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),k.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),k.copy(_e.boundingSphere.center)),k.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(we)){const be=_e.groups;for(let Ue=0,Oe=be.length;Ue<Oe;Ue++){const Re=be[Ue],et=we[Re.materialIndex];et&&et.visible&&y.push(A,_e,et,V,k.z,Re)}}else we.visible&&y.push(A,_e,we,V,k.z,null)}}const de=A.children;for(let _e=0,we=de.length;_e<we;_e++)fu(de[_e],F,V,G)}function Up(A,F,V,G){const j=A.opaque,de=A.transmissive,_e=A.transparent;m.setupLightsView(V),$===!0&&je.setGlobalState(v.clippingPlanes,V),G&&Ae.viewport(E.copy(G)),j.length>0&&Fo(j,F,V),de.length>0&&Fo(de,F,V),_e.length>0&&Fo(_e,F,V),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Op(A,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Qr(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Io:Ni,minFilter:Br,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const de=m.state.transmissionRenderTarget[G.id],_e=G.viewport||E;de.setSize(_e.z,_e.w);const we=v.getRenderTarget();v.setRenderTarget(de),v.getClearColor(B),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&Se.render(V);const be=v.toneMapping;v.toneMapping=cr;const Ue=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),$===!0&&je.setGlobalState(v.clippingPlanes,G),Fo(A,V,G),Te.updateMultisampleRenderTarget(de),Te.updateRenderTargetMipmap(de),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Re=0,et=F.length;Re<et;Re++){const vt=F[Re],_t=vt.object,xn=vt.geometry,tt=vt.material,Ce=vt.group;if(tt.side===Yn&&_t.layers.test(G.layers)){const Bt=tt.side;tt.side=gn,tt.needsUpdate=!0,Fp(_t,V,G,xn,tt,Ce),tt.side=Bt,tt.needsUpdate=!0,Oe=!0}}Oe===!0&&(Te.updateMultisampleRenderTarget(de),Te.updateRenderTargetMipmap(de))}v.setRenderTarget(we),v.setClearColor(B,X),Ue!==void 0&&(G.viewport=Ue),v.toneMapping=be}function Fo(A,F,V){const G=F.isScene===!0?F.overrideMaterial:null;for(let j=0,de=A.length;j<de;j++){const _e=A[j],we=_e.object,be=_e.geometry,Ue=G===null?_e.material:G,Oe=_e.group;we.layers.test(V.layers)&&Fp(we,F,V,be,Ue,Oe)}}function Fp(A,F,V,G,j,de){A.onBeforeRender(v,F,V,G,j,de),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(v,F,V,G,A,de),j.transparent===!0&&j.side===Yn&&j.forceSinglePass===!1?(j.side=gn,j.needsUpdate=!0,v.renderBufferDirect(V,F,G,j,A,de),j.side=fr,j.needsUpdate=!0,v.renderBufferDirect(V,F,G,j,A,de),j.side=Yn):v.renderBufferDirect(V,F,G,j,A,de),A.onAfterRender(v,F,V,G,j,de)}function ko(A,F,V){F.isScene!==!0&&(F=ge);const G=le.get(A),j=m.state.lights,de=m.state.shadowsArray,_e=j.state.version,we=se.getParameters(A,j.state,de,F,V),be=se.getProgramCacheKey(we);let Ue=G.programs;G.environment=A.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(A.isMeshStandardMaterial?b:N).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Ie),Ue=new Map,G.programs=Ue);let Oe=Ue.get(be);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===_e)return Bp(A,we),Oe}else we.uniforms=se.getUniforms(A),A.onBeforeCompile(we,v),Oe=se.acquireProgram(we,be),Ue.set(be,Oe),G.uniforms=we.uniforms;const Re=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=je.uniform),Bp(A,we),G.needsLights=jy(A),G.lightsStateVersion=_e,G.needsLights&&(Re.ambientLightColor.value=j.state.ambient,Re.lightProbe.value=j.state.probe,Re.directionalLights.value=j.state.directional,Re.directionalLightShadows.value=j.state.directionalShadow,Re.spotLights.value=j.state.spot,Re.spotLightShadows.value=j.state.spotShadow,Re.rectAreaLights.value=j.state.rectArea,Re.ltc_1.value=j.state.rectAreaLTC1,Re.ltc_2.value=j.state.rectAreaLTC2,Re.pointLights.value=j.state.point,Re.pointLightShadows.value=j.state.pointShadow,Re.hemisphereLights.value=j.state.hemi,Re.directionalShadowMap.value=j.state.directionalShadowMap,Re.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Re.spotShadowMap.value=j.state.spotShadowMap,Re.spotLightMatrix.value=j.state.spotLightMatrix,Re.spotLightMap.value=j.state.spotLightMap,Re.pointShadowMap.value=j.state.pointShadowMap,Re.pointShadowMatrix.value=j.state.pointShadowMatrix),G.currentProgram=Oe,G.uniformsList=null,Oe}function kp(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Ql.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Bp(A,F){const V=le.get(A);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function ky(A,F,V,G,j){F.isScene!==!0&&(F=ge),Te.resetTextureUnits();const de=F.fog,_e=G.isMeshStandardMaterial?F.environment:null,we=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Sr,be=(G.isMeshStandardMaterial?b:N).get(G.envMap||_e),Ue=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,vt=!!V.morphAttributes.color;let _t=cr;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_t=v.toneMapping);const xn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=xn!==void 0?xn.length:0,Ce=le.get(G),Bt=m.state.lights;if($===!0&&(re===!0||A!==M)){const Rn=A===M&&G.id===P;je.setState(G,A,Rn)}let nt=!1;G.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Bt.state.version||Ce.outputColorSpace!==we||j.isBatchedMesh&&Ce.batching===!1||!j.isBatchedMesh&&Ce.batching===!0||j.isBatchedMesh&&Ce.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ce.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ce.instancing===!1||!j.isInstancedMesh&&Ce.instancing===!0||j.isSkinnedMesh&&Ce.skinning===!1||!j.isSkinnedMesh&&Ce.skinning===!0||j.isInstancedMesh&&Ce.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ce.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ce.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ce.instancingMorph===!1&&j.morphTexture!==null||Ce.envMap!==be||G.fog===!0&&Ce.fog!==de||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==je.numPlanes||Ce.numIntersection!==je.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==Oe||Ce.morphTargets!==Re||Ce.morphNormals!==et||Ce.morphColors!==vt||Ce.toneMapping!==_t||Ce.morphTargetsCount!==tt)&&(nt=!0):(nt=!0,Ce.__version=G.version);let jn=Ce.currentProgram;nt===!0&&(jn=ko(G,F,j));let rs=!1,vn=!1,pu=!1;const bt=jn.getUniforms(),Ii=Ce.uniforms;if(Ae.useProgram(jn.program)&&(rs=!0,vn=!0,pu=!0),G.id!==P&&(P=G.id,vn=!0),rs||M!==A){bt.setValue(L,"projectionMatrix",A.projectionMatrix),bt.setValue(L,"viewMatrix",A.matrixWorldInverse);const Rn=bt.map.cameraPosition;Rn!==void 0&&Rn.setValue(L,ie.setFromMatrixPosition(A.matrixWorld)),Ze.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&bt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,vn=!0,pu=!0)}if(j.isSkinnedMesh){bt.setOptional(L,j,"bindMatrix"),bt.setOptional(L,j,"bindMatrixInverse");const Rn=j.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),bt.setValue(L,"boneTexture",Rn.boneTexture,Te))}j.isBatchedMesh&&(bt.setOptional(L,j,"batchingTexture"),bt.setValue(L,"batchingTexture",j._matricesTexture,Te),bt.setOptional(L,j,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",j._indirectTexture,Te),bt.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",j._colorsTexture,Te));const mu=V.morphAttributes;if((mu.position!==void 0||mu.normal!==void 0||mu.color!==void 0)&&qe.update(j,V,jn),(vn||Ce.receiveShadow!==j.receiveShadow)&&(Ce.receiveShadow=j.receiveShadow,bt.setValue(L,"receiveShadow",j.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ii.envMap.value=be,Ii.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(Ii.envMapIntensity.value=F.environmentIntensity),vn&&(bt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&By(Ii,pu),de&&G.fog===!0&&Ne.refreshFogUniforms(Ii,de),Ne.refreshMaterialUniforms(Ii,G,Y,q,m.state.transmissionRenderTarget[A.id]),Ql.upload(L,kp(Ce),Ii,Te)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ql.upload(L,kp(Ce),Ii,Te),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&bt.setValue(L,"center",j.center),bt.setValue(L,"modelViewMatrix",j.modelViewMatrix),bt.setValue(L,"normalMatrix",j.normalMatrix),bt.setValue(L,"modelMatrix",j.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Rn=G.uniformsGroups;for(let gu=0,zy=Rn.length;gu<zy;gu++){const jp=Rn[gu];ht.update(jp,jn),ht.bind(jp,jn)}}return jn}function By(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function jy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,F,V){le.get(A.texture).__webglTexture=F,le.get(A.depthTexture).__webglTexture=V;const G=le.get(A);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const V=le.get(A);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,V=0){T=A,R=F,w=V;let G=!0,j=null,de=!1,_e=!1;if(A){const be=le.get(A);if(be.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(be.__webglFramebuffer===void 0)Te.setupRenderTarget(A);else if(be.__hasExternalTextures)Te.rebindTextures(A,le.get(A.texture).__webglTexture,le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Re=A.depthTexture;if(be.__boundDepthTexture!==Re){if(Re!==null&&le.has(Re)&&(A.width!==Re.image.width||A.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(A)}}const Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(_e=!0);const Oe=le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?j=Oe[F][V]:j=Oe[F],de=!0):A.samples>0&&Te.useMultisampledRTT(A)===!1?j=le.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?j=Oe[V]:j=Oe,E.copy(A.viewport),C.copy(A.scissor),H=A.scissorTest}else E.copy(J).multiplyScalar(Y).floor(),C.copy(ae).multiplyScalar(Y).floor(),H=fe;if(Ae.bindFramebuffer(L.FRAMEBUFFER,j)&&G&&Ae.drawBuffers(A,j),Ae.viewport(E),Ae.scissor(C),Ae.setScissorTest(H),de){const be=le.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,V)}else if(_e){const be=le.get(A.texture),Ue=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,V||0,Ue)}P=-1},this.readRenderTargetPixels=function(A,F,V,G,j,de,_e){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){Ae.bindFramebuffer(L.FRAMEBUFFER,we);try{const be=A.texture,Ue=be.format,Oe=be.type;if(!Ze.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&V>=0&&V<=A.height-j&&L.readPixels(F,V,G,j,Be.convert(Ue),Be.convert(Oe),de)}finally{const be=T!==null?le.get(T).__webglFramebuffer:null;Ae.bindFramebuffer(L.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(A,F,V,G,j,de,_e){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){Ae.bindFramebuffer(L.FRAMEBUFFER,we);try{const be=A.texture,Ue=be.format,Oe=be.type;if(!Ze.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-G&&V>=0&&V<=A.height-j){const Re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),L.readPixels(F,V,G,j,Be.convert(Ue),Be.convert(Oe),0),L.flush();const et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);await gA(L,et,4);try{L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de)}finally{L.deleteBuffer(Re),L.deleteSync(et)}return de}}finally{const be=T!==null?le.get(T).__webglFramebuffer:null;Ae.bindFramebuffer(L.FRAMEBUFFER,be)}}},this.copyFramebufferToTexture=function(A,F=null,V=0){A.isTexture!==!0&&(Qa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const G=Math.pow(2,-V),j=Math.floor(A.image.width*G),de=Math.floor(A.image.height*G),_e=F!==null?F.x:0,we=F!==null?F.y:0;Te.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,_e,we,j,de),Ae.unbindTexture()},this.copyTextureToTexture=function(A,F,V=null,G=null,j=0){A.isTexture!==!0&&(Qa("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1],F=arguments[2],j=arguments[3]||0,V=null);let de,_e,we,be,Ue,Oe;V!==null?(de=V.max.x-V.min.x,_e=V.max.y-V.min.y,we=V.min.x,be=V.min.y):(de=A.image.width,_e=A.image.height,we=0,be=0),G!==null?(Ue=G.x,Oe=G.y):(Ue=0,Oe=0);const Re=Be.convert(F.format),et=Be.convert(F.type);Te.setTexture2D(F,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const vt=L.getParameter(L.UNPACK_ROW_LENGTH),_t=L.getParameter(L.UNPACK_IMAGE_HEIGHT),xn=L.getParameter(L.UNPACK_SKIP_PIXELS),tt=L.getParameter(L.UNPACK_SKIP_ROWS),Ce=L.getParameter(L.UNPACK_SKIP_IMAGES),Bt=A.isCompressedTexture?A.mipmaps[j]:A.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,we),L.pixelStorei(L.UNPACK_SKIP_ROWS,be),A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,j,Ue,Oe,de,_e,Re,et,Bt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,j,Ue,Oe,Bt.width,Bt.height,Re,Bt.data):L.texSubImage2D(L.TEXTURE_2D,j,Ue,Oe,de,_e,Re,et,Bt),L.pixelStorei(L.UNPACK_ROW_LENGTH,vt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t),L.pixelStorei(L.UNPACK_SKIP_PIXELS,xn),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce),j===0&&F.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Ae.unbindTexture()},this.copyTextureToTexture3D=function(A,F,V=null,G=null,j=0){A.isTexture!==!0&&(Qa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,A=arguments[2],F=arguments[3],j=arguments[4]||0);let de,_e,we,be,Ue,Oe,Re,et,vt;const _t=A.isCompressedTexture?A.mipmaps[j]:A.image;V!==null?(de=V.max.x-V.min.x,_e=V.max.y-V.min.y,we=V.max.z-V.min.z,be=V.min.x,Ue=V.min.y,Oe=V.min.z):(de=_t.width,_e=_t.height,we=_t.depth,be=0,Ue=0,Oe=0),G!==null?(Re=G.x,et=G.y,vt=G.z):(Re=0,et=0,vt=0);const xn=Be.convert(F.format),tt=Be.convert(F.type);let Ce;if(F.isData3DTexture)Te.setTexture3D(F,0),Ce=L.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Te.setTexture2DArray(F,0),Ce=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const Bt=L.getParameter(L.UNPACK_ROW_LENGTH),nt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),jn=L.getParameter(L.UNPACK_SKIP_PIXELS),rs=L.getParameter(L.UNPACK_SKIP_ROWS),vn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,be),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe),A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ce,j,Re,et,vt,de,_e,we,xn,tt,_t.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,j,Re,et,vt,de,_e,we,xn,_t.data):L.texSubImage3D(Ce,j,Re,et,vt,de,_e,we,xn,tt,_t),L.pixelStorei(L.UNPACK_ROW_LENGTH,Bt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,jn),L.pixelStorei(L.UNPACK_SKIP_ROWS,rs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vn),j===0&&F.generateMipmaps&&L.generateMipmap(Ce),Ae.unbindTexture()},this.initRenderTarget=function(A){le.get(A).__webglFramebuffer===void 0&&Te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Te.setTextureCube(A,0):A.isData3DTexture?Te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Te.setTexture2DArray(A,0):Te.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){R=0,w=0,T=null,Ae.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Ap?"display-p3":"srgb",n.unpackColorSpace=it.workingColorSpace===cu?"display-p3":"srgb"}}class TN extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class hf extends ma{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oc=new z,Fc=new z,Rx=new St,Ua=new Rp,bl=new uu,bd=new z,Cx=new z;class Uy extends Ht{constructor(e=new un,n=new hf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Oc.fromBufferAttribute(n,r-1),Fc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Oc.distanceTo(Fc);e.setAttribute("lineDistance",new wn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(r),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;Rx.copy(r).invert(),Ua.copy(e.ray).applyMatrix4(Rx);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const x=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=x,m=_-1;y<m;y+=u){const d=h.getX(y),g=h.getX(y+1),v=Tl(this,e,Ua,l,d,g);v&&n.push(v)}if(this.isLineLoop){const y=h.getX(_-1),m=h.getX(x),d=Tl(this,e,Ua,l,y,m);d&&n.push(d)}}else{const x=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let y=x,m=_-1;y<m;y+=u){const d=Tl(this,e,Ua,l,y,y+1);d&&n.push(d)}if(this.isLineLoop){const y=Tl(this,e,Ua,l,_-1,x);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Tl(t,e,n,i,r,s){const a=t.geometry.attributes.position;if(Oc.fromBufferAttribute(a,r),Fc.fromBufferAttribute(a,s),n.distanceSqToSegment(Oc,Fc,bd,Cx)>i)return;bd.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(bd);if(!(l<e.near||l>e.far))return{distance:l,point:Cx.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,object:t}}const Px=new z,Nx=new z;class AN extends Uy{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Px.fromBufferAttribute(n,r),Nx.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Px.distanceTo(Nx);e.setAttribute("lineDistance",new wn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}const Al=new z,Rl=new z,Td=new z,Cl=new Zn;class RN extends un{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(Ja*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,u=[0,0,0],h=["a","b","c"],f=new Array(3),p={},x=[];for(let _=0;_<l;_+=3){a?(u[0]=a.getX(_),u[1]=a.getX(_+1),u[2]=a.getX(_+2)):(u[0]=_,u[1]=_+1,u[2]=_+2);const{a:y,b:m,c:d}=Cl;if(y.fromBufferAttribute(o,u[0]),m.fromBufferAttribute(o,u[1]),d.fromBufferAttribute(o,u[2]),Cl.getNormal(Td),f[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,f[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,f[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let g=0;g<3;g++){const v=(g+1)%3,S=f[g],R=f[v],w=Cl[h[g]],T=Cl[h[v]],P=`${S}_${R}`,M=`${R}_${S}`;M in p&&p[M]?(Td.dot(p[M].normal)<=s&&(x.push(w.x,w.y,w.z),x.push(T.x,T.y,T.z)),p[M]=null):P in p||(p[P]={index0:u[g],index1:u[v],normal:Td.clone()})}}for(const _ in p)if(p[_]){const{index0:y,index1:m}=p[_];Al.fromBufferAttribute(o,y),Rl.fromBufferAttribute(o,m),x.push(Al.x,Al.y,Al.z),x.push(Rl.x,Rl.y,Rl.z)}this.setAttribute("position",new wn(x,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class CN extends ma{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gy,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Lx={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class PN{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){const f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=u.length;f<p;f+=2){const x=u[f],_=u[f+1];if(x.global&&(x.lastIndex=0),x.test(h))return _}return null}}}const NN=new PN;class Lp{constructor(e){this.manager=e!==void 0?e:NN,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Lp.DEFAULT_MATERIAL_NAME="__DEFAULT";class LN extends Lp{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Lx.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0),a;const o=Mo("img");function l(){h(),Lx.add(e,this),n&&n(this),s.manager.itemEnd(e)}function u(f){h(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class DN extends Lp{constructor(e){super(e)}load(e,n,i,r){const s=new rn,a=new LN(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}}class Oy extends Ht{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const Ad=new St,Dx=new z,Ix=new z;class IN{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pp,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Dx.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dx),Ix.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ix),n.updateMatrixWorld(),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class UN extends IN{constructor(){super(new Cy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ON extends Oy{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new UN}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class FN extends Oy{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ux{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kN extends is{constructor(e,n){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yp);const Ox={type:"change"},Dp={type:"start"},Fy={type:"end"},Pl=new Rp,Fx=new Gi,BN=Math.cos(70*pA.DEG2RAD),Rt=new z,ln=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rd=1e-6;class jN extends kN{constructor(e,n=null){super(e,n),this.state=st.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:or.ROTATE,MIDDLE:or.DOLLY,RIGHT:or.PAN},this.touches={ONE:Os.ROTATE,TWO:Os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new es,this._lastTargetPosition=new z,this._quat=new es().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ux,this._sphericalDelta=new Ux,this._scale=1,this._panOffset=new z,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new z,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=HN.bind(this),this._onPointerDown=zN.bind(this),this._onPointerUp=VN.bind(this),this._onContextMenu=KN.bind(this),this._onMouseWheel=XN.bind(this),this._onKeyDown=qN.bind(this),this._onTouchStart=$N.bind(this),this._onTouchMove=YN.bind(this),this._onMouseDown=GN.bind(this),this._onMouseMove=WN.bind(this),this._interceptControlDown=ZN.bind(this),this._interceptControlUp=JN.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ox),this.update(),this.state=st.NONE}update(e=null){const n=this.object.position;Rt.copy(n).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=ln:i>Math.PI&&(i-=ln),r<-Math.PI?r+=ln:r>Math.PI&&(r-=ln),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Rt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const u=new z(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),a=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Pl.origin.copy(this.object.position),Pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pl.direction))<BN?this.object.lookAt(this.target):(Fx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pl.intersectPlane(Fx,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Rd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rd||this._lastTargetPosition.distanceToSquared(this.target)>Rd?(this.dispatchEvent(Ox),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ln/60*this.autoRotateSpeed*e:ln/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Rt.setFromMatrixColumn(n,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,n){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(n,1):(Rt.setFromMatrixColumn(n,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Rt.copy(r).sub(this.target);let s=Rt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/n.clientHeight),this._rotateUp(ln*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/n.clientHeight),this._rotateUp(ln*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new ke,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function zN(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function HN(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function VN(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fy),this.state=st.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function GN(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case or.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=st.DOLLY;break;case or.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=st.ROTATE}break;case or.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Dp)}function WN(t){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function XN(t){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(t.preventDefault(),this.dispatchEvent(Dp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Fy))}function qN(t){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(t)}function $N(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Os.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=st.TOUCH_ROTATE;break;case Os.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=st.TOUCH_DOLLY_PAN;break;case Os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Dp)}function YN(t){switch(this._trackPointer(t),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=st.NONE}}function KN(t){this.enabled!==!1&&t.preventDefault()}function ZN(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JN(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QN({studyId:t,sequence:e,meta:n,cursor:i,urls:r,crosshair:s,hasMask:a}){const o=O.useRef(null),l=O.useRef(null),u=O.useRef(null),[h,f]=O.useState(""),[p,x]=O.useState(100),[_,y]=O.useState(!1),[m,d]=O.useState(!0),[g,v]=O.useState(!0);O.useEffect(()=>{if(!o.current)return;f("");const w=o.current,T=new TN;T.background=new Ye("#020911");let P;try{P=new bN({antialias:!0,preserveDrawingBuffer:!0})}catch{f("WebGL is unavailable in this browser. The three-plane viewer remains available.");return}P.setPixelRatio(Math.min(window.devicePixelRatio,2)),w.appendChild(P.domElement),P.domElement.setAttribute("aria-label","Interactive 3D MRI volume"),P.domElement.tabIndex=0;const M=n.shape,E=n.spacing,C=n.affine,H=new z(C[0][3],C[1][3],C[2][3]),B=new z(...M.map((k,ge)=>k*E[ge])),X=new z(...M.map((k,ge)=>(k-1)*E[ge]/2)).add(H),K=B.length()*1.3,q=new Dn(42,1,.01,K*20);q.up.set(0,0,1),q.position.set(K*.8,-K,K*.7);const Y=new jN(q,P.domElement);Y.enableDamping=!0,Y.minDistance=K*.1,Y.maxDistance=K*5,Y.saveState();const I=new AN(new RN(new ga(B.x,B.y,B.z)),new hf({color:"#23445d",transparent:!0,opacity:.6}));T.add(I);const Z=Pc.map(()=>{const k=new Qn(new un,new Cp({side:Yn,transparent:!0}));return T.add(k),k}),J=[0,1,2].map(k=>{const ge=new Uy(new un,new hf({color:["#2ed5cc","#5da9ff","#c9a5ff"][k],depthTest:!1,transparent:!0,opacity:.65}));return ge.renderOrder=3,T.add(ge),ge}),ae=new za;T.add(ae),T.add(new FN("#ffffff",1.7));const fe=new ON("#ffffff",2);fe.position.set(1,1,2),T.add(fe);const De={world:T,renderer:P,camera:q,controls:Y,slices:Z,lines:J,center:X,origin:H,shape:M,spacing:E,distance:K,maskGroup:ae,alive:!0};u.current=De;const $=()=>{!w.clientWidth||!w.clientHeight||(q.aspect=w.clientWidth/w.clientHeight,q.updateProjectionMatrix(),P.setSize(w.clientWidth,w.clientHeight))},re=new ResizeObserver($);re.observe(w),$();let pe=0;const ie=()=>{pe=requestAnimationFrame(ie),Y.update(),P.render(T,q)};return ie(),a&&fetch(`/api/examinations/${t}/assets/meshes`).then(k=>{if(!k.ok)throw new Error("Mask surface unavailable");return k.json()}).then(k=>{if(De.alive)for(const ge of k.meshes){const Pe=new un;Pe.setAttribute("position",new wn(ge.vertices.flat(),3)),Pe.setIndex(ge.faces.flat()),Pe.translate(-X.x,-X.y,-X.z),Pe.computeVertexNormals(),ae.add(new Qn(Pe,new CN({color:ge.color,roughness:.75,side:Yn})))}}).catch(k=>{De.alive&&f(k.message)}),()=>{De.alive=!1,cancelAnimationFrame(pe),re.disconnect(),Y.dispose(),T.traverse(k=>{var ge,Pe;(ge=k.geometry)==null||ge.dispose(),k.material&&((Pe=k.material.map)==null||Pe.dispose(),k.material.dispose())}),P.dispose(),w.removeChild(P.domElement),u.current=null}},[t,e,a]),O.useEffect(()=>{const w=u.current;if(!w)return;const T=i.map((P,M)=>P*w.spacing[M]+w.origin.getComponent(M)-w.center.getComponent(M));Pc.forEach((P,M)=>{const[E,C,H]=Do[P],B=w.shape.map((Y,I)=>-Y*w.spacing[I]/2),X=B.map(Y=>-Y),K=[[B[E],B[C]],[X[E],B[C]],[X[E],X[C]],[B[E],X[C]]].flatMap(([Y,I])=>{const Z=[...T];return Z[E]=Y,Z[C]=I,Z[H]=T[H],Z}),q=new un;q.setAttribute("position",new wn(K,3)),q.setAttribute("uv",new wn([0,0,1,0,1,1,0,1],2)),q.setIndex([0,1,2,0,2,3]),w.slices[M].geometry.dispose(),w.slices[M].geometry=q}),w.lines.forEach((P,M)=>{const E=[...T],C=[...T];E[M]=-w.shape[M]*w.spacing[M]/2,C[M]=-E[M];const H=new un().setFromPoints([new z(...E),new z(...C)]);P.geometry.dispose(),P.geometry=H,P.visible=s})},[i,n,e,s]),O.useEffect(()=>{const w=u.current;if(!w)return;let T=!1;const P=setTimeout(()=>r.forEach((M,E)=>new DN().load(M,C=>{var H;if(T||!w.alive){C.dispose();return}C.colorSpace=qn,(H=w.slices[E].material.map)==null||H.dispose(),w.slices[E].material.map=C,w.slices[E].material.needsUpdate=!0},void 0,()=>{T||f("A 3D slice texture could not be loaded")})),60);return()=>{T=!0,clearTimeout(P)}},[r.join("|"),e]),O.useEffect(()=>{const w=u.current;w&&(w.slices.forEach(T=>{T.visible=m,T.material.opacity=p/100}),w.maskGroup.visible=g,w.controls.mouseButtons.LEFT=_?or.PAN:or.ROTATE)},[p,_,m,g,e]);const S=w=>{const T=u.current;T&&(T.camera.position.sub(T.controls.target).multiplyScalar(w).add(T.controls.target),T.controls.update())},R=()=>{const w=u.current;w&&(w.camera.position.sub(w.controls.target).applyAxisAngle(new z(0,0,1),Math.PI/8).add(w.controls.target),w.controls.update())};return c.jsxs("section",{className:"panel volume-panel",ref:l,children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(Db,{size:16}),c.jsx("h2",{children:"Interactive 3D reconstruction"}),c.jsx("span",{className:"muted ml-auto",children:"Orthogonal volume slices"})]}),c.jsxs("div",{className:"volume-stage",ref:o,children:[h&&c.jsx("p",{className:"viewer-error",children:h}),c.jsxs("span",{className:"volume-caption",children:[n.spatial_units==="mm"?"Patient space · mm":"Spatial unit unspecified",c.jsx("br",{}),"R → right · A → anterior · S → superior"]})]}),c.jsxs("div",{className:"volume-toolbar",children:[c.jsxs("div",{className:"button-row",children:[c.jsx("button",{className:`icon-btn ${_?"active":""}`,title:"Toggle pan mode",onClick:()=>y(!_),children:c.jsx(Wb,{size:16})}),c.jsx("button",{className:"icon-btn",title:"Rotate 3D view",onClick:R,children:c.jsx($_,{size:16})}),c.jsx("button",{className:"icon-btn",title:"Zoom in 3D",onClick:()=>S(.8),children:c.jsx(Z_,{size:16})}),c.jsx("button",{className:"icon-btn",title:"Zoom out 3D",onClick:()=>S(1.25),children:c.jsx(J_,{size:16})}),c.jsx("button",{className:"icon-btn",title:"Reset 3D camera",onClick:()=>{var w;return(w=u.current)==null?void 0:w.controls.reset()},children:c.jsx(_p,{size:16})}),c.jsx("button",{className:"icon-btn",title:"Fullscreen 3D",onClick:()=>{var w;document.fullscreenElement?document.exitFullscreen():(w=l.current)==null||w.requestFullscreen().catch(()=>f("Fullscreen is unavailable"))},children:c.jsx(q_,{size:16})})]}),c.jsxs("span",{className:"muted",children:["Drag to ",_?"pan":"rotate"," · scroll to zoom · right-drag to pan"]})]}),c.jsxs("div",{className:"volume-controls",children:[c.jsxs("label",{className:"check-row",children:[c.jsx("input",{type:"checkbox",checked:m,onChange:w=>d(w.target.checked)}),"MRI planes"]}),a&&c.jsxs("label",{className:"check-row",children:[c.jsx("input",{type:"checkbox",checked:g,onChange:w=>v(w.target.checked)}),"3D mask"]}),c.jsxs("label",{className:"range-label",children:["Opacity",c.jsx("input",{type:"range","aria-label":"3D opacity",min:"10",max:"100",value:p,onChange:w=>x(Number(w.target.value))}),c.jsxs("span",{children:[p,"%"]})]})]})]})}const kx={t1:"T1 shows brain anatomy before contrast.",t1ce:"T1ce highlights tissue that takes up contrast.",t2:"T2 makes fluid and water-rich tissue stand out.",flair:"FLAIR dims normal fluid so changes in nearby brain tissue stand out."},eL=[{color:"#f45566",name:"Red · Non-enhancing core",description:"Area the model labeled as core without contrast enhancement."},{color:"#38c890",name:"Green · Edema",description:"Area the model labeled as swelling-related signal."},{color:"#ffca4c",name:"Yellow · Enhancing tumor",description:"Area the model labeled as enhancing tissue."}],tL=({initialStudyId:t,onBack:e})=>{var ae,fe,De,$,re,pe,ie;const n=Q_("mri",t),i=yr(),{study:r}=n,[s,a]=O.useState([]),[o,l]=O.useState({}),[u,h]=O.useState(!1),[f,p]=O.useState(""),[x,_]=O.useState([0,0,0]),[y,m]=O.useState(1),[d,g]=O.useState(.5),[v,S]=O.useState(.5),[R,w]=O.useState("mri"),[T,P]=O.useState(!0),M=r==null?void 0:r.result,E=(M==null?void 0:M.metadata_json)||{},C=E.series||[],H=(r==null?void 0:r.status)==="COMPLETED"&&E.reconstruction==="READY",B=(ae=E.modalities)==null?void 0:ae[f],X=!!(M!=null&&M.inference_executed)&&!!((fe=M==null?void 0:M.assets)!=null&&fe.segmentation_view);O.useEffect(()=>{(r==null?void 0:r.status)==="AWAITING_SELECTION"&&(a(C.filter(k=>k.valid).slice(0,1).map(k=>k.id)),l(Object.fromEntries(C.map(k=>[k.id,k.sequence||""])))),H&&(p(E.default_modality),w(X?"overlay":"mri"))},[r==null?void 0:r.id,r==null?void 0:r.status]);const K=(De=E.modalities)==null?void 0:De[E.default_modality];O.useEffect(()=>{var k;!H||!K||_(Ng(K.shape,K.affine,(k=M==null?void 0:M.measurements)==null?void 0:k.centroid_ras_mm,X?E.affected_display_slices:[]))},[r==null?void 0:r.id,H,K,X,M,E.affected_display_slices]);const q=X&&Array.isArray(E.affected_display_slices)?E.affected_display_slices:[],Y=()=>{var k;_(Ng(B.shape,B.affine,(k=M==null?void 0:M.measurements)==null?void 0:k.centroid_ras_mm,q)),w("overlay"),P(!0),v<.25&&S(.5)},I=B?Pc.map(k=>Pg(r.id,f,k,x[Do[k][2]],X?R:"mri",v,y,d)):[],Z=()=>{B&&_(B.shape.map(k=>Math.floor(k/2))),m(1),g(.5),w("mri")},J=H?3:(r==null?void 0:r.status)==="AWAITING_SELECTION"||n.busy?1:0;return c.jsxs("div",{className:"workstation",children:[c.jsxs("header",{className:"module-header",children:[c.jsx("button",{className:"icon-btn","aria-label":"Back to dashboard",onClick:e||(()=>i("/")),children:c.jsx(V_,{size:19})}),c.jsxs("div",{children:[c.jsx("div",{className:"eyebrow",children:"IMAGING WORKSPACE / MR"}),c.jsx("h1",{children:"Brain MRI analysis"}),c.jsx("p",{children:"Full-series reconstruction & optional tumor segmentation"})]}),c.jsxs("div",{className:"module-actions",children:[H&&c.jsxs("span",{className:"badge success",children:[c.jsx(Rc,{size:13}),"Reconstruction ready"]}),r&&!n.busy&&c.jsxs("button",{className:"btn",onClick:n.reset,children:[c.jsx(vp,{size:15}),"New study"]})]})]}),c.jsx("nav",{className:"workflow","aria-label":"MRI workflow",children:["Upload series","Validate & select","Reconstruct volume","Review & report"].map((k,ge)=>c.jsxs(qs.Fragment,{children:[c.jsxs("div",{className:ge===J?"current":ge<J?"complete":"",children:[c.jsx("span",{children:ge<J?c.jsx(Rc,{size:14}):ge+1}),k]}),ge<3&&c.jsx(G_,{size:13})]},k))}),c.jsxs("div",{className:"workspace-body",children:[n.error&&c.jsx("div",{className:"error-box",role:"alert",children:n.error}),(r==null?void 0:r.options.synthetic_test)&&c.jsx("div",{className:"test-banner",children:"RESEARCH / TEST STUDY · Verification input, not a clinical examination."}),r&&c.jsxs("div",{className:"study-context",children:[c.jsx("strong",{children:r.patient_name}),c.jsx("span",{children:r.patient_code}),c.jsxs("span",{children:["Study ",r.id.slice(0,8).toUpperCase()]}),c.jsxs("span",{children:["Uploaded ",new Date(r.created_at).toLocaleString()]})]}),!r&&!n.loading&&c.jsxs("div",{className:"upload-layout",children:[c.jsx(ey,{mri:!0,uploading:n.uploading,progress:n.progress,onUpload:n.upload,onCancel:n.cancel}),c.jsxs("aside",{className:"import-guide panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(Tg,{size:17}),c.jsx("h2",{children:"Before you import"})]}),c.jsxs("div",{className:"panel-body",children:[c.jsx("h3",{children:"One subject. Complete geometry."}),c.jsx("p",{children:"Choose a DICOM folder, an archive of one study, or up to four NIfTI sequences. A single MRI screenshot cannot reconstruct a 3D volume."}),c.jsxs("ol",{children:[c.jsxs("li",{children:[c.jsx("b",{children:"Inspect the source"}),c.jsx("span",{children:"Read series, matrix, orientation and voxel spacing."})]}),c.jsxs("li",{children:[c.jsx("b",{children:"Validate & select"}),c.jsx("span",{children:"Review series metadata before loading pixels."})]}),c.jsxs("li",{children:[c.jsx("b",{children:"Reconstruct & navigate"}),c.jsx("span",{children:"Explore synchronized axial, coronal, sagittal and 3D views."})]}),c.jsxs("li",{children:[c.jsx("b",{children:"Review available analysis"}),c.jsx("span",{children:"AI segmentation requires compatible trained weights and all required inputs."})]})]}),c.jsxs("div",{className:"neutral-note",children:[c.jsx(pa,{size:18}),c.jsx("span",{children:"3D reconstruction works independently of an AI model."})]}),c.jsx(Cc,{})]})]})]}),(n.busy||n.loading)&&c.jsxs("section",{className:"panel processing-panel",role:"status",children:[c.jsx(X_,{size:27,className:"spin"}),c.jsx("h2",{children:n.loading&&!r?"Opening study":r==null?void 0:r.stage}),c.jsx("p",{children:"Processing on the local server. You can reopen this study from Studies."}),r&&c.jsx("button",{className:"btn",onClick:n.cancel,children:"Cancel processing"})]}),r&&["FAILED","CANCELLED"].includes(r.status)&&c.jsxs("section",{className:"panel panel-body",children:[c.jsx("h2",{children:r.status==="FAILED"?"MRI series validation / reconstruction failed":"Processing cancelled"}),c.jsx("p",{className:"error-box",children:r.error||r.stage}),c.jsx("p",{className:"muted",children:"Recommended action: select a consistent MR series with valid spatial metadata, or a supported 3D NIfTI volume."}),c.jsx("button",{className:"btn primary",onClick:n.reset,children:"Choose another series"})]}),((r==null?void 0:r.options.demo_mode)||(r==null?void 0:r.options.legacy_import))&&c.jsx("div",{className:"error-box",children:"LEGACY DEMO — simulated results are disabled. Upload source images to create a real reconstruction."}),(r==null?void 0:r.status)==="AWAITING_SELECTION"&&c.jsxs("section",{className:"panel series-review",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(ql,{size:17}),c.jsx("h2",{children:"Review detected MRI series"}),c.jsx("span",{className:"badge success ml-auto",children:"Header inspection complete"})]}),c.jsxs("div",{className:"panel-body",children:[c.jsxs("div",{className:"metric-strip",children:[c.jsxs("div",{children:[c.jsx("span",{children:"Files detected"}),c.jsx("strong",{children:E.files_detected})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Series detected"}),c.jsx("strong",{children:C.length})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Valid series"}),c.jsx("strong",{children:C.filter(k=>k.valid).length})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Selected"}),c.jsxs("strong",{children:[s.length," / 4"]})]})]}),c.jsx("p",{className:"muted",children:"Select one series to view, or compatible sequences from the same study. Sequence names are suggestions from source metadata; verify assignments before inference."}),c.jsx("div",{className:"series-list",children:C.map(k=>{var ge,Pe,at;return c.jsxs("div",{className:`series-card ${s.includes(k.id)?"selected":""}`,children:[c.jsxs("div",{className:"between",children:[c.jsxs("label",{className:"check-row",children:[c.jsx("input",{type:"checkbox","aria-label":`Select ${k.name}`,disabled:!k.valid||!s.includes(k.id)&&s.length>=4,checked:s.includes(k.id),onChange:L=>a(L.target.checked?[...s,k.id]:s.filter(Xe=>Xe!==k.id))}),c.jsx("strong",{children:k.name})]}),c.jsx("span",{className:`badge ${k.valid?"success":"danger"}`,children:k.valid?"VALID GEOMETRY":"INVALID SERIES"})]}),c.jsxs("div",{className:"series-details",children:[c.jsxs("span",{children:[k.format," · ",k.modality||"Unknown modality"]}),c.jsxs("span",{children:[k.slices??"—"," slices"]}),c.jsx("span",{children:((ge=k.shape)==null?void 0:ge.join(" × "))||"Matrix unavailable"}),c.jsxs("span",{children:[(Pe=k.spacing)==null?void 0:Pe.map(L=>L.toFixed(3)).join(" × ")," ",k.spatial_units]}),c.jsx("span",{children:k.orientation||"No orientation"})]}),c.jsxs("div",{className:"between",children:[c.jsxs("span",{className:"muted",children:[k.study_name||"Study name not provided",k.study_date?` · ${k.study_date}`:""]}),c.jsxs("label",{className:"inline-field",children:["Sequence",c.jsxs("select",{"aria-label":`Sequence for ${k.name}`,value:o[k.id]||"",onChange:L=>l({...o,[k.id]:L.target.value}),children:[c.jsx("option",{value:"",children:"Unspecified"}),["t1","t1ce","t2","flair"].map(L=>c.jsx("option",{value:L,children:L.toUpperCase()},L))]})]})]}),k.error&&c.jsx("p",{className:"error-box",children:k.error}),(at=k.warnings)==null?void 0:at.map(L=>c.jsx("p",{className:"muted",children:L},L)),k.acquisition&&c.jsxs("details",{children:[c.jsx("summary",{children:"Acquisition information"}),c.jsx("dl",{className:"metadata",children:Object.entries(k.acquisition).filter(([,L])=>L).map(([L,Xe])=>c.jsxs(qs.Fragment,{children:[c.jsx("dt",{children:L}),c.jsx("dd",{children:String(Xe)})]},L))})]})]},k.id)})}),c.jsxs("label",{className:"check-row",children:[c.jsx("input",{type:"checkbox",checked:u,onChange:k=>h(k.target.checked)}),"For optional segmentation: inputs are skull-stripped, atlas-aligned and co-registered at 1 mm isotropic spacing as required by the installed BraTS model."]}),c.jsxs("div",{className:"between",children:[c.jsx("span",{className:"muted",children:"Original source geometry is retained. Viewer previews are optimized on the server."}),c.jsxs("button",{className:"btn primary",disabled:!s.length,onClick:()=>n.run({run_model:!0,series_ids:s,modality_map:o,preprocessed_confirmed:u}),children:[c.jsx(ql,{size:16}),"Reconstruct selected volume"]})]})]})]}),H&&B&&c.jsxs("div",{className:"analysis-layout",children:[c.jsxs("div",{className:"imaging-column",children:[c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(ql,{size:16}),c.jsxs("h2",{children:["2D MRI views ",c.jsx("span",{className:"muted",children:"/ synchronized"})]}),c.jsx("select",{"aria-label":"Displayed MRI sequence",value:f,onChange:k=>p(k.target.value),className:"ml-auto",children:Object.entries(E.modalities).map(([k,ge])=>c.jsx("option",{value:k,children:["t1","t1ce","t2","flair"].includes(k)?k.toUpperCase():ge.name},k))})]}),kx[f]&&c.jsx("p",{className:"muted small px-4 pt-3",children:kx[f]}),X&&c.jsxs("section",{className:"panel-body","aria-label":"MRI model findings",children:[c.jsxs("div",{className:"between flex-wrap gap-2",children:[c.jsx("h3",{children:"Model-marked regions"}),q.length>0&&c.jsxs("button",{className:"btn primary",onClick:Y,children:[c.jsx(bg,{size:15}),"Show marked region"]})]}),q.length>0?c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"muted small mt-2",children:[q.length," axial slices contain model markings."," ","Current axial slice ",x[2]+1,q.includes(x[2])?" contains a marking.":" has no marking."]}),c.jsx("dl",{className:"grid gap-2 mt-2 sm:grid-cols-3",children:eL.map(k=>c.jsxs("div",{children:[c.jsx("dt",{className:"small font-semibold",style:{color:k.color},children:k.name}),c.jsx("dd",{className:"muted small",children:k.description})]},k.name))}),c.jsx("p",{className:"muted small mt-2",children:"The model labels patterns across the four MRI sequences. The overlay shows where those patterns appear. Their cause requires clinical assessment."})]}):c.jsx("p",{className:"muted small",children:"The model returned no regions visible in the viewer above its configured threshold."})]}),c.jsxs("div",{className:"mpr-toolbar",children:[c.jsxs("label",{className:"range-label",children:[c.jsx(Jb,{size:14}),"Window",c.jsx("input",{"aria-label":"MRI window",type:"range",min:"0.05",max:"2",step:".05",value:y,onChange:k=>m(Number(k.target.value))})]}),c.jsxs("label",{className:"range-label",children:["Level",c.jsx("input",{"aria-label":"MRI level",type:"range",min:"0",max:"1",step:".01",value:d,onChange:k=>g(Number(k.target.value))})]}),c.jsx("button",{className:`icon-btn ${T?"active":""}`,title:"Toggle crosshair",onClick:()=>P(!T),children:c.jsx(bg,{size:15})}),c.jsx("button",{className:"icon-btn",title:"Reset MRI view",onClick:Z,children:c.jsx(_p,{size:15})})]}),c.jsx("div",{className:"mpr-grid",children:Pc.map((k,ge)=>c.jsx(vT,{plane:k,shape:B.shape,spacing:B.spacing,cursor:x,setCursor:_,crosshair:T,url:I[ge]},k))}),c.jsxs("div",{className:"viewer-footer",children:[c.jsx("span",{children:"Click or drag to position the shared cursor · scroll to step through slices"}),c.jsxs("span",{className:"mono",children:["XYZ ",x.map(k=>k+1).join(" / ")]})]})]}),c.jsxs("div",{className:"reconstruction-row",children:[c.jsx(QN,{studyId:r.id,sequence:f,meta:B,cursor:x,urls:I,crosshair:T,hasMask:X}),c.jsxs("section",{className:"panel study-details",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx(Tg,{size:16}),c.jsx("h2",{children:"Study geometry"})]}),c.jsxs("div",{className:"panel-body",children:[c.jsxs("dl",{className:"metadata",children:[c.jsx("dt",{children:"Series"}),c.jsx("dd",{children:B.name}),c.jsx("dt",{children:"Source"}),c.jsxs("dd",{children:[B.format," · ",B.modality]}),c.jsx("dt",{children:"Source matrix"}),c.jsx("dd",{children:($=B.source_shape)==null?void 0:$.join(" × ")}),c.jsx("dt",{children:"Source slices"}),c.jsx("dd",{children:B.source_slices}),c.jsx("dt",{children:"Voxel spacing"}),c.jsxs("dd",{children:[(re=B.source_spacing)==null?void 0:re.map(k=>k.toFixed(3)).join(" × ")," ",B.spatial_units]}),c.jsx("dt",{children:"Viewer matrix"}),c.jsx("dd",{children:B.shape.join(" × ")}),c.jsx("dt",{children:"Viewer orientation"}),c.jsx("dd",{children:"RAS / anatomical planes"}),c.jsx("dt",{children:"Series detected"}),c.jsx("dd",{children:E.series_detected})]}),c.jsx("p",{className:"muted small",children:E.display_note}),c.jsxs("div",{className:"segmentation-controls",children:[c.jsx("h3",{children:"Segmentation display"}),X?c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"button-row",children:["mri","mask","overlay"].map(k=>c.jsx("button",{className:`btn ${R===k?"active":""}`,onClick:()=>w(k),children:k.toUpperCase()},k))}),c.jsxs("label",{className:"range-label",children:["Opacity",c.jsx("input",{"aria-label":"Mask opacity",type:"range",min:"0",max:"1",step:".05",value:v,onChange:k=>S(Number(k.target.value))})]})]}):c.jsxs("p",{className:"neutral-note",children:[((pe=M==null?void 0:M.model)==null?void 0:pe.status)==="INPUT_REQUIRED"?"ADDITIONAL INPUTS REQUIRED":((ie=M==null?void 0:M.model)==null?void 0:ie.status)==="ERROR"?"MODEL ERROR":"NO SEGMENTATION OUTPUT",c.jsx("br",{}),"No mask or tumor surface exists for this study."]})]})]})]})]}),c.jsxs("section",{className:"panel filmstrip-panel",children:[c.jsxs("div",{className:"panel-title",children:[c.jsx("h2",{children:"Axial filmstrip"}),c.jsx("span",{className:"muted ml-auto",children:"Generated from uploaded volume"})]}),c.jsx("div",{className:"filmstrip",children:(E.filmstrip||[]).map(k=>c.jsxs("button",{"aria-label":`Go to axial slice ${k+1}`,className:x[2]===k?"selected":"",onClick:()=>_([x[0],x[1],k]),children:[c.jsx("img",{src:Pg(r.id,f,"axial",k,"mri",.5,1,.5),alt:`Axial thumbnail ${k+1}`}),c.jsx("span",{children:k+1})]},k))})]}),c.jsxs("details",{className:"panel explanation",children:[c.jsxs("summary",{children:[c.jsx(xp,{size:15}),"How the analysis works"]}),c.jsx("p",{children:"Files are validated and DICOM slices ordered by physical position. The server reconstructs a volume using actual pixels, orientation and spacing, then resamples viewing planes into RAS coordinates. Compatible AI models can segment correctly prepared sequences; masks and measurements come only from model outputs. All views share the same voxel cursor."})]})]}),c.jsx(ty,{study:r})]})]})]})},nL=()=>{const t=_r(),[e,n]=O.useState(()=>{const s=localStorage.getItem("medai_user");return s?JSON.parse(s):null});O.useEffect(()=>{localStorage.getItem("medai_token")&&Ph.me().then(n).catch(()=>n(null))},[]);const i=async()=>{await Ph.logout(),n(null),window.location.href="/login"},r=t.pathname==="/login";return!e&&!r?c.jsx(ng,{to:"/login",replace:!0}):r?c.jsx(hT,{onLoginSuccess:n}):c.jsxs("div",{className:"h-screen w-screen flex flex-col bg-[#070B14] overflow-hidden text-slate-100 font-sans",children:[c.jsx(nT,{user:e,onLogout:i}),c.jsxs("div",{className:"flex-1 flex overflow-hidden",children:[c.jsx(iT,{}),c.jsx("main",{className:"flex-1 flex flex-col overflow-hidden bg-[#070B14]",children:c.jsxs(rM,{children:[c.jsx(Pn,{path:"/",element:c.jsx(sT,{})}),c.jsx(Pn,{path:"/chest-xray",element:c.jsx(pT,{})}),c.jsx(Pn,{path:"/fracture",element:c.jsx(mT,{})}),c.jsx(Pn,{path:"/brain-mri",element:c.jsx(tL,{})}),c.jsx(Pn,{path:"/patients",element:c.jsx(aT,{})}),c.jsx(Pn,{path:"/studies",element:c.jsx(oT,{})}),c.jsx(Pn,{path:"/reports",element:c.jsx(lT,{})}),c.jsx(Pn,{path:"/models",element:c.jsx(cT,{})}),c.jsx(Pn,{path:"/audit",element:c.jsx(uT,{})}),c.jsx(Pn,{path:"/settings",element:c.jsx(dT,{})}),c.jsx(Pn,{path:"*",element:c.jsx(ng,{to:"/",replace:!0})})]})})]})]})};function iL(){return c.jsx(fM,{children:c.jsx(nL,{})})}Cd.createRoot(document.getElementById("root")).render(c.jsx(qs.StrictMode,{children:c.jsx(iL,{})}));
