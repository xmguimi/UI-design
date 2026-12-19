(()=>{var yg=Object.create;var zf=Object.defineProperty;var bg=Object.getOwnPropertyDescriptor;var Sg=Object.getOwnPropertyNames;var Tg=Object.getPrototypeOf,Eg=Object.prototype.hasOwnProperty;var fe=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var zg=(t,e,a,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Sg(e))!Eg.call(t,n)&&n!==a&&zf(t,n,{get:()=>e[n],enumerable:!(l=bg(e,n))||l.enumerable});return t};var T=(t,e,a)=>(a=t!=null?yg(Tg(t)):{},zg(e||!t||!t.__esModule?zf(a,"default",{value:t,enumerable:!0}):a,t));var Hf=fe(A=>{"use strict";var Yc=Symbol.for("react.transitional.element"),_g=Symbol.for("react.portal"),Ng=Symbol.for("react.fragment"),xg=Symbol.for("react.strict_mode"),Og=Symbol.for("react.profiler"),Ag=Symbol.for("react.consumer"),Dg=Symbol.for("react.context"),Cg=Symbol.for("react.forward_ref"),Mg=Symbol.for("react.suspense"),Rg=Symbol.for("react.memo"),Af=Symbol.for("react.lazy"),Ug=Symbol.for("react.activity"),wg=Symbol.for("react.view_transition"),_f=Symbol.iterator;function Yg(t){return t===null||typeof t!="object"?null:(t=_f&&t[_f]||t["@@iterator"],typeof t=="function"?t:null)}var Df={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Cf=Object.assign,Mf={};function hl(t,e,a){this.props=t,this.context=e,this.refs=Mf,this.updater=a||Df}hl.prototype.isReactComponent={};hl.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};hl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Rf(){}Rf.prototype=hl.prototype;function Hc(t,e,a){this.props=t,this.context=e,this.refs=Mf,this.updater=a||Df}var Bc=Hc.prototype=new Rf;Bc.constructor=Hc;Cf(Bc,hl.prototype);Bc.isPureReactComponent=!0;var Nf=Array.isArray;function wc(){}var J={H:null,A:null,T:null,S:null},Uf=Object.prototype.hasOwnProperty;function qc(t,e,a){var l=a.ref;return{$$typeof:Yc,type:t,key:e,ref:l!==void 0?l:null,props:a}}function Hg(t,e){return qc(t.type,e,t.props)}function Lc(t){return typeof t=="object"&&t!==null&&t.$$typeof===Yc}function Bg(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var xf=/\/+/g;function Uc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Bg(""+t.key):e.toString(36)}function qg(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(wc,wc):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function pl(t,e,a,l,n){var u=typeof t;(u==="undefined"||u==="boolean")&&(t=null);var i=!1;if(t===null)i=!0;else switch(u){case"bigint":case"string":case"number":i=!0;break;case"object":switch(t.$$typeof){case Yc:case _g:i=!0;break;case Af:return i=t._init,pl(i(t._payload),e,a,l,n)}}if(i)return n=n(t),i=l===""?"."+Uc(t,0):l,Nf(n)?(a="",i!=null&&(a=i.replace(xf,"$&/")+"/"),pl(n,e,a,"",function(r){return r})):n!=null&&(Lc(n)&&(n=Hg(n,a+(n.key==null||t&&t.key===n.key?"":(""+n.key).replace(xf,"$&/")+"/")+i)),e.push(n)),1;i=0;var c=l===""?".":l+":";if(Nf(t))for(var o=0;o<t.length;o++)l=t[o],u=c+Uc(l,o),i+=pl(l,e,a,u,n);else if(o=Yg(t),typeof o=="function")for(t=o.call(t),o=0;!(l=t.next()).done;)l=l.value,u=c+Uc(l,o++),i+=pl(l,e,a,u,n);else if(u==="object"){if(typeof t.then=="function")return pl(qg(t),e,a,l,n);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return i}function wu(t,e,a){if(t==null)return t;var l=[],n=0;return pl(t,l,"","",function(u){return e.call(a,u,n++)}),l}function Lg(t){if(t._status===-1){var e=t._result,a=e();a.then(function(l){(t._status===0||t._status===-1)&&(t._status=1,t._result=l,a.status===void 0&&(a.status="fulfilled",a.value=l))},function(l){(t._status===0||t._status===-1)&&(t._status=2,t._result=l,a.status===void 0&&(a.status="rejected",a.reason=l))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var Of=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function wf(t){var e=J.T,a={};a.types=e!==null?e.types:null,J.T=a;try{var l=t(),n=J.S;n!==null&&n(a,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(wc,Of)}catch(u){Of(u)}finally{e!==null&&a.types!==null&&(e.types=a.types),J.T=e}}function Yf(t){var e=J.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else wf(Yf.bind(null,t))}var Gg={map:wu,forEach:function(t,e,a){wu(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return wu(t,function(){e++}),e},toArray:function(t){return wu(t,function(e){return e})||[]},only:function(t){if(!Lc(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};A.Activity=Ug;A.Children=Gg;A.Component=hl;A.Fragment=Ng;A.Profiler=Og;A.PureComponent=Hc;A.StrictMode=xg;A.Suspense=Mg;A.ViewTransition=wg;A.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=J;A.__COMPILER_RUNTIME={__proto__:null,c:function(t){return J.H.useMemoCache(t)}};A.addTransitionType=Yf;A.cache=function(t){return function(){return t.apply(null,arguments)}};A.cacheSignal=function(){return null};A.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var l=Cf({},t.props),n=t.key;if(e!=null)for(u in e.key!==void 0&&(n=""+e.key),e)!Uf.call(e,u)||u==="key"||u==="__self"||u==="__source"||u==="ref"&&e.ref===void 0||(l[u]=e[u]);var u=arguments.length-2;if(u===1)l.children=a;else if(1<u){for(var i=Array(u),c=0;c<u;c++)i[c]=arguments[c+2];l.children=i}return qc(t.type,n,l)};A.createContext=function(t){return t={$$typeof:Dg,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:Ag,_context:t},t};A.createElement=function(t,e,a){var l,n={},u=null;if(e!=null)for(l in e.key!==void 0&&(u=""+e.key),e)Uf.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(n[l]=e[l]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var c=Array(i),o=0;o<i;o++)c[o]=arguments[o+2];n.children=c}if(t&&t.defaultProps)for(l in i=t.defaultProps,i)n[l]===void 0&&(n[l]=i[l]);return qc(t,u,n)};A.createRef=function(){return{current:null}};A.forwardRef=function(t){return{$$typeof:Cg,render:t}};A.isValidElement=Lc;A.lazy=function(t){return{$$typeof:Af,_payload:{_status:-1,_result:t},_init:Lg}};A.memo=function(t,e){return{$$typeof:Rg,type:t,compare:e===void 0?null:e}};A.startTransition=wf;A.unstable_useCacheRefresh=function(){return J.H.useCacheRefresh()};A.use=function(t){return J.H.use(t)};A.useActionState=function(t,e,a){return J.H.useActionState(t,e,a)};A.useCallback=function(t,e){return J.H.useCallback(t,e)};A.useContext=function(t){return J.H.useContext(t)};A.useDebugValue=function(){};A.useDeferredValue=function(t,e){return J.H.useDeferredValue(t,e)};A.useEffect=function(t,e){return J.H.useEffect(t,e)};A.useEffectEvent=function(t){return J.H.useEffectEvent(t)};A.useId=function(){return J.H.useId()};A.useImperativeHandle=function(t,e,a){return J.H.useImperativeHandle(t,e,a)};A.useInsertionEffect=function(t,e){return J.H.useInsertionEffect(t,e)};A.useLayoutEffect=function(t,e){return J.H.useLayoutEffect(t,e)};A.useMemo=function(t,e){return J.H.useMemo(t,e)};A.useOptimistic=function(t,e){return J.H.useOptimistic(t,e)};A.useReducer=function(t,e,a){return J.H.useReducer(t,e,a)};A.useRef=function(t){return J.H.useRef(t)};A.useState=function(t){return J.H.useState(t)};A.useSyncExternalStore=function(t,e,a){return J.H.useSyncExternalStore(t,e,a)};A.useTransition=function(){return J.H.useTransition()};A.version="19.3.1"});var H=fe((Zb,Bf)=>{"use strict";Bf.exports=Hf()});var kf=fe(I=>{"use strict";function Qc(t,e){var a=t.length;t.push(e);t:for(;0<a;){var l=a-1>>>1,n=t[l];if(0<Yu(n,e))t[l]=e,t[a]=n,a=l;else break t}}function de(t){return t.length===0?null:t[0]}function Bu(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var l=0,n=t.length,u=n>>>1;l<u;){var i=2*(l+1)-1,c=t[i],o=i+1,r=t[o];if(0>Yu(c,a))o<n&&0>Yu(r,c)?(t[l]=r,t[o]=a,l=o):(t[l]=c,t[i]=a,l=i);else if(o<n&&0>Yu(r,a))t[l]=r,t[o]=a,l=o;else break t}}return e}function Yu(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}I.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(qf=performance,I.unstable_now=function(){return qf.now()}):(Gc=Date,Lf=Gc.now(),I.unstable_now=function(){return Gc.now()-Lf});var qf,Gc,Lf,De=[],Pe=[],Xg=1,kt=null,Tt=3,Zc=!1,_n=!1,Nn=!1,jc=!1,Vf=typeof setTimeout=="function"?setTimeout:null,Qf=typeof clearTimeout=="function"?clearTimeout:null,Gf=typeof setImmediate<"u"?setImmediate:null;function Hu(t){for(var e=de(Pe);e!==null;){if(e.callback===null)Bu(Pe);else if(e.startTime<=t)Bu(Pe),e.sortIndex=e.expirationTime,Qc(De,e);else break;e=de(Pe)}}function Kc(t){if(Nn=!1,Hu(t),!_n)if(de(De)!==null)_n=!0,bl||(bl=!0,yl());else{var e=de(Pe);e!==null&&kc(Kc,e.startTime-t)}}var bl=!1,xn=-1,Zf=5,jf=-1;function Kf(){return jc?!0:!(I.unstable_now()-jf<Zf)}function Xc(){if(jc=!1,bl){var t=I.unstable_now();jf=t;var e=!0;try{t:{_n=!1,Nn&&(Nn=!1,Qf(xn),xn=-1),Zc=!0;var a=Tt;try{e:{for(Hu(t),kt=de(De);kt!==null&&!(kt.expirationTime>t&&Kf());){var l=kt.callback;if(typeof l=="function"){kt.callback=null,Tt=kt.priorityLevel;var n=l(kt.expirationTime<=t);if(t=I.unstable_now(),typeof n=="function"){kt.callback=n,Hu(t),e=!0;break e}kt===de(De)&&Bu(De),Hu(t)}else Bu(De);kt=de(De)}if(kt!==null)e=!0;else{var u=de(Pe);u!==null&&kc(Kc,u.startTime-t),e=!1}}break t}finally{kt=null,Tt=a,Zc=!1}e=void 0}}finally{e?yl():bl=!1}}}var yl;typeof Gf=="function"?yl=function(){Gf(Xc)}:typeof MessageChannel<"u"?(Vc=new MessageChannel,Xf=Vc.port2,Vc.port1.onmessage=Xc,yl=function(){Xf.postMessage(null)}):yl=function(){Vf(Xc,0)};var Vc,Xf;function kc(t,e){xn=Vf(function(){t(I.unstable_now())},e)}I.unstable_IdlePriority=5;I.unstable_ImmediatePriority=1;I.unstable_LowPriority=4;I.unstable_NormalPriority=3;I.unstable_Profiling=null;I.unstable_UserBlockingPriority=2;I.unstable_cancelCallback=function(t){t.callback=null};I.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Zf=0<t?Math.floor(1e3/t):5};I.unstable_getCurrentPriorityLevel=function(){return Tt};I.unstable_next=function(t){switch(Tt){case 1:case 2:case 3:var e=3;break;default:e=Tt}var a=Tt;Tt=e;try{return t()}finally{Tt=a}};I.unstable_requestPaint=function(){jc=!0};I.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Tt;Tt=t;try{return e()}finally{Tt=a}};I.unstable_scheduleCallback=function(t,e,a){var l=I.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?l+a:l):a=l,t){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=a+n,t={id:Xg++,callback:e,priorityLevel:t,startTime:a,expirationTime:n,sortIndex:-1},a>l?(t.sortIndex=a,Qc(Pe,t),de(De)===null&&t===de(Pe)&&(Nn?(Qf(xn),xn=-1):Nn=!0,kc(Kc,a-l))):(t.sortIndex=n,Qc(De,t),_n||Zc||(_n=!0,bl||(bl=!0,yl()))),t};I.unstable_shouldYield=Kf;I.unstable_wrapCallback=function(t){var e=Tt;return function(){var a=Tt;Tt=e;try{return t.apply(this,arguments)}finally{Tt=a}}}});var Ff=fe((Kb,Jf)=>{"use strict";Jf.exports=kf()});var If=fe(Et=>{"use strict";var Vg=H();function $f(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ta(){}var _t={d:{f:ta,r:function(){throw Error($f(522))},D:ta,C:ta,L:ta,m:ta,X:ta,S:ta,M:ta},p:0,findDOMNode:null},Qg=Symbol.for("react.portal"),Zg=Symbol.for("react.recoverable"),Wf=Symbol.for("react.optimistic_key");function jg(t,e,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qg,key:l==null?null:l===Wf?Wf:""+l,children:t,containerInfo:e,implementation:a}}var On=Vg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function qu(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_t;Et.browser=function(t){return{$$typeof:Zg,_reason:t}};Et.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error($f(299));return jg(t,e,null,a)};Et.flushSync=function(t){var e=On.T,a=_t.p;try{if(On.T=null,_t.p=2,t)return t()}finally{On.T=e,_t.p=a,_t.d.f()}};Et.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,_t.d.C(t,e))};Et.prefetchDNS=function(t){typeof t=="string"&&_t.d.D(t)};Et.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,l=qu(a,e.crossOrigin),n=typeof e.integrity=="string"?e.integrity:void 0,u=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?_t.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:n,fetchPriority:u}):a==="script"&&_t.d.X(t,{crossOrigin:l,integrity:n,fetchPriority:u,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Et.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=qu(e.as,e.crossOrigin);_t.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&_t.d.M(t)};Et.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,l=qu(a,e.crossOrigin);_t.d.L(t,a,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Et.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=qu(e.as,e.crossOrigin);_t.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else _t.d.m(t)};Et.requestFormReset=function(t){_t.d.r(t)};Et.unstable_batchedUpdates=function(t,e){return t(e)};Et.useFormState=function(t,e,a){return On.H.useFormState(t,e,a)};Et.useFormStatus=function(){return On.H.useHostTransitionStatus()};Et.version="19.3.1"});var ed=fe((Jb,td)=>{"use strict";function Pf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Pf)}catch(t){console.error(t)}}Pf(),td.exports=If()});var X1=fe(bc=>{"use strict";var rt=Ff(),Gm=H(),Kg=ed();function b(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Xm(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function vu(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function Vm(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Qm(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ad(t){if(vu(t)!==t)throw Error(b(188))}function kg(t){var e=t.alternate;if(!e){if(e=vu(t),e===null)throw Error(b(188));return e!==t?null:t}for(var a=t,l=e;;){var n=a.return;if(n===null)break;var u=n.alternate;if(u===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===a)return ad(n),t;if(u===l)return ad(n),e;u=u.sibling}throw Error(b(188))}if(a.return!==l.return)a=n,l=u;else{for(var i=!1,c=n.child;c;){if(c===a){i=!0,a=n,l=u;break}if(c===l){i=!0,l=n,a=u;break}c=c.sibling}if(!i){for(c=u.child;c;){if(c===a){i=!0,a=u,l=n;break}if(c===l){i=!0,l=u,a=n;break}c=c.sibling}if(!i)throw Error(b(189))}}if(a.alternate!==l)throw Error(b(190))}if(a.tag!==3)throw Error(b(188));return a.stateNode.current===a?t:e}function Zm(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Zm(t),e!==null)return e;t=t.sibling}return null}function wt(t,e,a,l,n,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,l,n,u)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&wt(t.child,e,a,l,n,u))return!0;t=t.sibling}return!1}function el(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function ld(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function jm(t){var e=[null,null],a=el(t);return a===null||Km(e,t,a.child,{foundSelf:!1}),e}function Km(t,e,a,l){for(;a!==null;){if(a===e)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&Km(t,e,a.child,l))return!0;a=a.sibling}return!1}function ot(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(b(559))}}var xl=null,xo=null;function Jg(t,e,a){return t===a?!0:t===e?(xl=t,!0):!1}function Fg(t,e,a){return t===a?(xo=t,!1):t===e?(xo!==null&&(xl=t),!0):!1}function nd(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Oo(t,e,a){for(var l=0,n=t;n;n=a(n))l++;n=0;for(var u=e;u;u=a(u))n++;for(;0<l-n;)t=a(t),l--;for(;0<n-l;)e=a(e),n--;for(;l--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var K=Object.assign,Wg=Symbol.for("react.element"),Lu=Symbol.for("react.transitional.element"),wn=Symbol.for("react.portal"),Ol=Symbol.for("react.fragment"),km=Symbol.for("react.strict_mode"),Ao=Symbol.for("react.profiler"),Jm=Symbol.for("react.consumer"),ye=Symbol.for("react.context"),Br=Symbol.for("react.forward_ref"),Do=Symbol.for("react.suspense"),Co=Symbol.for("react.suspense_list"),qr=Symbol.for("react.memo"),na=Symbol.for("react.lazy"),Mo=Symbol.for("react.activity"),$g=Symbol.for("react.legacy_hidden"),Ig=Symbol.for("react.memo_cache_sentinel"),Ro=Symbol.for("react.view_transition"),Pg=Symbol.for("react.recoverable"),ud=Symbol.iterator;function An(t){return t===null||typeof t!="object"?null:(t=ud&&t[ud]||t["@@iterator"],typeof t=="function"?t:null)}var tp=Symbol.for("react.client.reference");function Uo(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===tp?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ol:return"Fragment";case Ao:return"Profiler";case km:return"StrictMode";case Do:return"Suspense";case Co:return"SuspenseList";case Mo:return"Activity";case Ro:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case wn:return"Portal";case ye:return t.displayName||"Context";case Jm:return(t._context.displayName||"Context")+".Consumer";case Br:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case qr:return e=t.displayName||null,e!==null?e:Uo(t.type)||"Memo";case na:e=t._payload,t=t._init;try{return Uo(t(e))}catch{}}return null}var Yn=Array.isArray,O=Gm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=Kg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Va={pending:!1,data:null,method:null,action:null},wo=[],Al=-1;function Ne(t){return{current:t}}function ht(t){0>Al||(t.current=wo[Al],wo[Al]=null,Al--)}function $(t,e){Al++,wo[Al]=t.current,t.current=e}var Ee=Ne(null),In=Ne(null),ma=Ne(null),Ni=Ne(null);function xi(t,e){switch($(ma,e),$(In,t),$(Ee,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?bm(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=bm(e),t=p1(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ht(Ee),$(Ee,t)}function Jl(){ht(Ee),ht(In),ht(ma)}function Yo(t){var e=t.memoizedState;e!==null&&(nn._currentValue=e.memoizedState,$(Ni,t)),e=Ee.current;var a=p1(e,t.type);e!==a&&($(In,t),$(Ee,a))}function Oi(t){In.current===t&&(ht(Ee),ht(In)),Ni.current===t&&(ht(Ni),nn._currentValue=Va)}var Jc,id;function aa(t){if(Jc===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Jc=e&&e[1]||"",id=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jc+t+id}var Fc=!1;function Wc(t,e){if(!t||Fc)return"";Fc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(y){var s=y}Reflect.construct(t,[],g)}else{try{g.call()}catch(y){s=y}g=!1;try{var m=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new t}finally{g&&(m!==void 0?Object.defineProperty(t.prototype,"props",m):delete t.prototype.props)}}}else{try{throw Error()}catch(y){s=y}(g=t())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(y){if(y&&s&&typeof y.stack=="string")return[y.stack,s.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),i=u[0],c=u[1];if(i&&c){var o=i.split(`
`),r=c.split(`
`);for(n=l=0;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;for(;n<r.length&&!r[n].includes("DetermineComponentFrameRoot");)n++;if(l===o.length||n===r.length)for(l=o.length-1,n=r.length-1;1<=l&&0<=n&&o[l]!==r[n];)n--;for(;1<=l&&0<=n;l--,n--)if(o[l]!==r[n]){if(l!==1||n!==1)do if(l--,n--,0>n||o[l]!==r[n]){var f=`
`+o[l].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=l&&0<=n);break}}}finally{Fc=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?aa(a):""}function ep(t,e){switch(t.tag){case 26:case 27:case 5:return aa(t.type);case 16:return aa("Lazy");case 13:return t.child!==e&&e!==null?aa("Suspense Fallback"):aa("Suspense");case 19:return aa("SuspenseList");case 0:case 15:return Wc(t.type,!1);case 11:return Wc(t.type.render,!1);case 1:return Wc(t.type,!0);case 31:return aa("Activity");case 30:return aa("ViewTransition");default:return""}}function cd(t){try{var e="",a=null;do e+=ep(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ho=Object.prototype.hasOwnProperty,Lr=rt.unstable_scheduleCallback,$c=rt.unstable_cancelCallback,ap=rt.unstable_shouldYield,lp=rt.unstable_requestPaint,Xt=rt.unstable_now,np=rt.unstable_getCurrentPriorityLevel,Fm=rt.unstable_ImmediatePriority,Wm=rt.unstable_UserBlockingPriority,Ai=rt.unstable_NormalPriority,up=rt.unstable_LowPriority,$m=rt.unstable_IdlePriority,ip=rt.log,cp=rt.unstable_setDisableYieldValue,gu=null,Vt=null;function ca(t){if(typeof ip=="function"&&cp(t),Vt&&typeof Vt.setStrictMode=="function")try{Vt.setStrictMode(gu,t)}catch{}}var Qt=Math.clz32?Math.clz32:sp,op=Math.log,rp=Math.LN2;function sp(t){return t>>>=0,t===0?32:31-(op(t)/rp|0)|0}var Gu=256,Xu=262144,Vu=4194304;function Ba(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function tc(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var n=0,u=t.suspendedLanes,i=t.pingedLanes;t=t.warmLanes;var c=l&134217727;return c!==0?(l=c&~u,l!==0?n=Ba(l):(i&=c,i!==0?n=Ba(i):a||(a=c&~t,a!==0&&(n=Ba(a))))):(c=l&~u,c!==0?n=Ba(c):i!==0?n=Ba(i):a||(a=l&~t,a!==0&&(n=Ba(a)))),n===0?0:e!==0&&e!==n&&(e&u)===0&&(u=n&-n,a=e&-e,u>=a||u===32&&(a&4194048)!==0)?e:n}function pu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Im(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var l=31-Qt(a),n=1<<l;e|=t[l],a&=~n}return e}function fp(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pm(){var t=Vu;return Vu<<=1,(Vu&62914560)===0&&(Vu=4194304),t}function Ic(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function hu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function dp(t,e,a,l,n,u){var i=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var c=t.entanglements,o=t.expirationTimes,r=t.hiddenUpdates;for(a=i&~a;0<a;){var f=31-Qt(a),g=1<<f;c[f]=0,o[f]=-1;var s=r[f];if(s!==null)for(r[f]=null,f=0;f<s.length;f++){var m=s[f];m!==null&&(m.lane&=-536870913)}a&=~g}l!==0&&t0(t,l,0),u!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=u&~(i&~e))}function t0(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-Qt(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function e0(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-Qt(a),n=1<<l;n&e|t[l]&e&&(t[l]|=e),a&=~n}}function a0(t,e){var a=e&-e;return a=(a&42)!==0?1:Gr(a),(a&(t.suspendedLanes|e))!==0?0:a}function Gr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Xr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function l0(){var t=L.p;return t!==0?t:(t=window.event,t===void 0?32:q1(t.type))}function od(t,e){var a=L.p;try{return L.p=t,e()}finally{L.p=a}}var Ve=Math.random().toString(36).slice(2),gt="__reactFiber$"+Ve,Yt="__reactProps$"+Ve,on="__reactContainer$"+Ve,rd="__reactEvents$"+Ve,mp="__reactListeners$"+Ve,vp="__reactHandles$"+Ve,sd="__reactResources$"+Ve,yu="__reactMarker$"+Ve,Di="__reactLoad$"+Ve;function ec(t){delete t[gt],delete t[Yt],delete t[mp],delete t[vp]}function Ga(t){var e;if(e=t[gt])return e;for(var a=t.parentNode;a;){if(e=a[on]||a[gt]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Om(t);t!==null;){if(a=t[gt])return a;t=Om(t)}return e}t=a,a=t.parentNode}return null}function rn(t){if(t=t[gt]||t[on]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Hn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(b(33))}function ql(t){var e=t[sd];return e||(e=t[sd]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function dt(t){t[yu]=!0}function n0(t){t[Di]=void 0}var u0=new Set,i0={};function al(t,e){Fl(t,e),Fl(t+"Capture",e)}function Fl(t,e){for(i0[t]=e,t=0;t<e.length;t++)u0.add(e[t])}var gp=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fd={},dd={};function pp(t){return Ho.call(dd,t)?!0:Ho.call(fd,t)?!1:gp.test(t)?dd[t]=!0:(fd[t]=!0,!1)}var B=!1;function md(){var t=B;return B=!1,t}function ii(t,e,a){if(pp(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function Qu(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function Ce(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,l)}}function Bt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function c0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function hp(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,u=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return n.call(this)},set:function(i){a=""+i,u.call(this,i)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(i){a=""+i},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Bo(t){if(!t._valueTracker){var e=c0(t)?"checked":"value";t._valueTracker=hp(t,e,""+t[e])}}function o0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=c0(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}var yp=/[\n"\\]/g;function It(t){return t.replace(yp,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function qo(t,e,a,l,n,u,i,c){t.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?t.type=i:t.removeAttribute("type"),e!=null?i==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Bt(e)):t.value!==""+Bt(e)&&(t.value=""+Bt(e)):i!=="submit"&&i!=="reset"||t.removeAttribute("value"),e!=null?i==="number"&&t.value==e?Pc(t,Bt(t.value)):Pc(t,Bt(e)):a!=null?Pc(t,Bt(a)):l!=null&&t.removeAttribute("value"),n==null&&u!=null&&(t.defaultChecked=!!u),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Bt(c):t.removeAttribute("name")}function r0(t,e,a,l,n,u,i,c){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){Bo(t);return}a=a!=null?""+Bt(a):"",e=e!=null?""+Bt(e):a,c||e===t.value||(t.value=e),t.defaultValue=e}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=c?t.checked:!!l,t.defaultChecked=!!l,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.name=i),Bo(t)}function Pc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Ll(t,e,a,l){if(t=t.options,e){e={};for(var n=0;n<a.length;n++)e["$"+a[n]]=!0;for(a=0;a<t.length;a++)n=e.hasOwnProperty("$"+t[a].value),t[a].selected!==n&&(t[a].selected=n),n&&l&&(t[a].defaultSelected=!0)}else{for(a=""+Bt(a),e=null,n=0;n<t.length;n++){if(t[n].value===a){t[n].selected=!0,l&&(t[n].defaultSelected=!0);return}e!==null||t[n].disabled||(e=t[n])}e!==null&&(e.selected=!0)}}function s0(t,e,a){if(e!=null&&(e=""+Bt(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Bt(a):""}function f0(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(b(92));if(Yn(l)){if(1<l.length)throw Error(b(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=Bt(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),Bo(t)}function Wl(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var bp=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vd(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||bp.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function d0(t,e,a){if(e!=null&&typeof e!="object")throw Error(b(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",B=!0);for(var n in e)l=e[n],e.hasOwnProperty(n)&&a[n]!==l&&(vd(t,n,l),B=!0)}else for(var u in e)e.hasOwnProperty(u)&&vd(t,u,e[u])}function Vr(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tp=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ci(t){return Tp.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function be(){}var Lo=null;function Qr(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Dl=null,Gl=null;function gd(t){var e=rn(t);if(e&&(t=e.stateNode)){var a=t[Yt]||null;t:switch(t=e.stateNode,e.type){case"input":if(qo(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+It(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var n=l[Yt]||null;if(!n)throw Error(b(90));qo(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&o0(l)}break t;case"textarea":s0(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Ll(t,!!a.multiple,e,!1)}}}var to=!1;function m0(t,e,a){if(to)return t(e,a);to=!0;try{var l=t(e);return l}finally{if(to=!1,(Dl!==null||Gl!==null)&&(gc(),Dl&&(e=Dl,t=Gl,Gl=Dl=null,gd(e),t)))for(e=0;e<t.length;e++)gd(t[e])}}function Pn(t,e){var a=t.stateNode;if(a===null)return null;var l=a[Yt]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(b(231,e,typeof a));return a}var He=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Go=!1;if(He)try{Sl={},Object.defineProperty(Sl,"passive",{get:function(){Go=!0}}),window.addEventListener("test",Sl,Sl),window.removeEventListener("test",Sl,Sl)}catch{Go=!1}var Sl,oa=null,Zr=null,oi=null;function v0(){if(oi)return oi;var t,e=Zr,a=e.length,l,n="value"in oa?oa.value:oa.textContent,u=n.length;for(t=0;t<a&&e[t]===n[t];t++);var i=a-t;for(l=1;l<=i&&e[a-l]===n[u-l];l++);return oi=n.slice(t,1<l?1-l:void 0)}function ri(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Zu(){return!0}function pd(){return!1}function At(t){function e(a,l,n,u,i){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(a=t[c],this[c]=a?a(u):u[c]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Zu:pd,this.isPropagationStopped=pd,this}return K(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Zu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Zu)},persist:function(){},isPersistent:Zu}),e}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ac=At(Aa),bu=K({},Aa,{view:0,detail:0}),Ep=At(bu),eo,ao,Dn,lc=K({},bu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jr,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Dn&&(Dn&&t.type==="mousemove"?(eo=t.screenX-Dn.screenX,ao=t.screenY-Dn.screenY):ao=eo=0,Dn=t),eo)},movementY:function(t){return"movementY"in t?t.movementY:ao}}),hd=At(lc),zp=K({},lc,{dataTransfer:0}),_p=At(zp),Np=K({},bu,{relatedTarget:0}),lo=At(Np),xp=K({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),Op=At(xp),Ap=K({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Dp=At(Ap),Cp=K({},Aa,{data:0}),yd=At(Cp),Mp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Up={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wp(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Up[t])?!!e[t]:!1}function jr(){return wp}var Yp=K({},bu,{key:function(t){if(t.key){var e=Mp[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ri(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Rp[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jr,charCode:function(t){return t.type==="keypress"?ri(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ri(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Hp=At(Yp),Bp=K({},lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bd=At(Bp),qp=K({},Aa,{submitter:0}),Lp=At(qp),Gp=K({},bu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jr}),Xp=At(Gp),Vp=K({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qp=At(Vp),Zp=K({},lc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jp=At(Zp),Kp=K({},Aa,{newState:0,oldState:0,source:0}),kp=At(Kp),Jp=[9,13,27,32],Kr=He&&"CompositionEvent"in window,Ln=null;He&&"documentMode"in document&&(Ln=document.documentMode);var Fp=He&&"TextEvent"in window&&!Ln,g0=He&&(!Kr||Ln&&8<Ln&&11>=Ln),Sd=" ",Td=!1;function p0(t,e){switch(t){case"keyup":return Jp.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function h0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Cl=!1;function Wp(t,e){switch(t){case"compositionend":return h0(e);case"keypress":return e.which!==32?null:(Td=!0,Sd);case"textInput":return t=e.data,t===Sd&&Td?null:t;default:return null}}function $p(t,e){if(Cl)return t==="compositionend"||!Kr&&p0(t,e)?(t=v0(),oi=Zr=oa=null,Cl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return g0&&e.locale!=="ko"?null:e.data;default:return null}}var Ip={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ed(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Ip[t.type]:e==="textarea"}function y0(t,e,a,l){Dl?Gl?Gl.push(l):Gl=[l]:Dl=l,e=$i(e,"onChange"),0<e.length&&(a=new ac("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var Gn=null,tu=null;function Pp(t){m1(t,0)}function nc(t){var e=Hn(t);if(o0(e))return t}function zd(t,e){if(t==="change")return e}var b0=!1;He&&(He?(Ku="oninput"in document,Ku||(no=document.createElement("div"),no.setAttribute("oninput","return;"),Ku=typeof no.oninput=="function"),ju=Ku):ju=!1,b0=ju&&(!document.documentMode||9<document.documentMode));var ju,Ku,no;function _d(){Gn&&(Gn.detachEvent("onpropertychange",S0),tu=Gn=null)}function S0(t){if(t.propertyName==="value"&&nc(tu)){var e=[];y0(e,tu,t,Qr(t)),m0(Pp,e)}}function th(t,e,a){t==="focusin"?(_d(),Gn=e,tu=a,Gn.attachEvent("onpropertychange",S0)):t==="focusout"&&_d()}function eh(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return nc(tu)}function ah(t,e){if(t==="click")return nc(e)}function lh(t,e){if(t==="input"||t==="change")return nc(e)}function nh(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var jt=typeof Object.is=="function"?Object.is:nh;function eu(t,e){if(jt(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Ho.call(e,n)||!jt(t[n],e[n]))return!1}return!0}function Xo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Nd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function xd(t,e){var a=Nd(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Nd(a)}}function T0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?T0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function E0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Xo(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Xo(t.document)}return e}function kr(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var uh=He&&"documentMode"in document&&11>=document.documentMode,Ml=null,Vo=null,Xn=null,Qo=!1;function Od(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Qo||Ml==null||Ml!==Xo(l)||(l=Ml,"selectionStart"in l&&kr(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Xn&&eu(Xn,l)||(Xn=l,l=$i(Vo,"onSelect"),0<l.length&&(e=new ac("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=Ml)))}function Ya(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Rl={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionrun:Ya("Transition","TransitionRun"),transitionstart:Ya("Transition","TransitionStart"),transitioncancel:Ya("Transition","TransitionCancel"),transitionend:Ya("Transition","TransitionEnd")},uo={},z0={};He&&(z0=document.createElement("div").style,"AnimationEvent"in window||(delete Rl.animationend.animation,delete Rl.animationiteration.animation,delete Rl.animationstart.animation),"TransitionEvent"in window||delete Rl.transitionend.transition);function ll(t){if(uo[t])return uo[t];if(!Rl[t])return t;var e=Rl[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in z0)return uo[t]=e[a];return t}var _0=ll("animationend"),N0=ll("animationiteration"),x0=ll("animationstart"),ih=ll("transitionrun"),ch=ll("transitionstart"),oh=ll("transitioncancel"),O0=ll("transitionend"),A0=new Map,Zo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zo.push("scrollEnd");function oe(t,e){A0.set(t,e),al(e,[t])}var rh=0;function Be(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=ce.identifierPrefix;var a=rh++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function Ad(t){if(t==null||typeof t=="string")return t;var e=null,a=kl;if(a!==null)for(var l=0;l<a.length;l++){var n=t[a[l]];if(n!=null){if(n==="none")return"none";e=e==null?n:e+(" "+n)}}return e??t.default}function Qe(t,e){return t=Ad(t),e=Ad(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ci=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ft=[],Ul=0,Jr=0;function uc(){for(var t=Ul,e=Jr=Ul=0;e<t;){var a=Ft[e];Ft[e++]=null;var l=Ft[e];Ft[e++]=null;var n=Ft[e];Ft[e++]=null;var u=Ft[e];if(Ft[e++]=null,l!==null&&n!==null){var i=l.pending;i===null?n.next=n:(n.next=i.next,i.next=n),l.pending=n}u!==0&&D0(a,n,u)}}function ic(t,e,a,l){Ft[Ul++]=t,Ft[Ul++]=e,Ft[Ul++]=a,Ft[Ul++]=l,Jr|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function Fr(t,e,a,l){return ic(t,e,a,l),Mi(t)}function nl(t,e){return ic(t,null,null,e),Mi(t)}function D0(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var n=!1,u=t.return;u!==null;)u.childLanes|=a,l=u.alternate,l!==null&&(l.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(n=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,n&&e!==null&&(n=31-Qt(a),t=u.hiddenUpdates,l=t[n],l===null?t[n]=[e]:l.push(e),e.lane=a|536870912),u):null}function Mi(t){if(50<$n)throw $n=0,bi=null,Error(b(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var wl={};function sh(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rt(t,e,a,l){return new sh(t,e,a,l)}function Wr(t){return t=t.prototype,!(!t||!t.isReactComponent)}function we(t,e){var a=t.alternate;return a===null?(a=Rt(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function C0(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function si(t,e,a,l,n,u){var i=0;if(l=t,typeof l=="function")Wr(l)&&(i=1);else if(typeof l=="string")i=Hy(t,a,Ee.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(l){case Mo:return t=Rt(31,a,e,n),t.elementType=Mo,t.lanes=u,t;case Ol:return Qa(a.children,n,u,e);case km:i=8,n|=24;break;case Ao:return t=Rt(12,a,e,n|2),t.elementType=Ao,t.lanes=u,t;case Do:return t=Rt(13,a,e,n),t.elementType=Do,t.lanes=u,t;case Co:return t=Rt(19,a,e,n),t.elementType=Co,t.lanes=u,t;case $g:case Ro:return t=n|32,t=Rt(30,a,e,t),t.elementType=Ro,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case ye:i=10;break t;case Jm:i=9;break t;case Br:i=11;break t;case qr:i=14;break t;case na:i=16,l=null;break t}i=29,a=Error(b(130,t===null?"null":typeof t,"")),l=null}return e=Rt(i,a,e,n),e.elementType=t,e.type=l,e.lanes=u,e}function Qa(t,e,a,l){return t=Rt(7,t,l,e),t.lanes=a,t}function io(t,e,a){return t=Rt(6,t,null,e),t.lanes=a,t}function M0(t){var e=Rt(18,null,null,0);return e.stateNode=t,e}function co(t,e,a){return e=Rt(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Dd=new WeakMap;function Pt(t,e){if(typeof t=="object"&&t!==null){var a=Dd.get(t);return a!==void 0?a:(e={value:t,source:e,stack:cd(e)},Dd.set(t,e),e)}return{value:t,source:e,stack:cd(e)}}var Yl=[],Hl=0,Ri=null,au=0,Wt=[],$t=0,za=null,Se=1,Te="";function Re(t,e){Yl[Hl++]=au,Yl[Hl++]=Ri,Ri=t,au=e}function R0(t,e,a){Wt[$t++]=Se,Wt[$t++]=Te,Wt[$t++]=za,za=t;var l=Se;t=Te;var n=32-Qt(l)-1;l&=~(1<<n),a+=1;var u=32-Qt(e)+n;if(30<u){var i=n-n%5;u=(l&(1<<i)-1).toString(32),l>>=i,n-=i,Se=1<<32-Qt(e)+n|a<<n|l,Te=u+t}else Se=1<<u|a<<n|l,Te=t}function cc(t){t.return!==null&&(Re(t,1),R0(t,1,0))}function $r(t){for(;t===Ri;)Ri=Yl[--Hl],Yl[Hl]=null,au=Yl[--Hl],Yl[Hl]=null;for(;t===za;)za=Wt[--$t],Wt[$t]=null,Te=Wt[--$t],Wt[$t]=null,Se=Wt[--$t],Wt[$t]=null}function U0(t,e){Wt[$t++]=Se,Wt[$t++]=Te,Wt[$t++]=za,Se=e.id,Te=e.overflow,za=t}var mt=null,W=null,M=!1,va=null,te=!1,jo=Error(b(519));function _a(t){var e=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw lu(Pt(e,t)),jo}function Cd(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[gt]=t,e[Yt]=l,a){case"dialog":R("cancel",e),R("close",e);break;case"iframe":case"object":case"embed":R("load",e);break;case"video":case"audio":for(a=0;a<cu.length;a++)R(cu[a],e);break;case"source":R("error",e);break;case"img":case"image":case"link":R("error",e),R("load",e);break;case"details":R("toggle",e);break;case"input":R("invalid",e),r0(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":R("invalid",e);break;case"textarea":R("invalid",e),f0(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||g1(e.textContent,a)?(l.popover!=null&&(R("beforetoggle",e),R("toggle",e)),l.onScroll!=null&&R("scroll",e),l.onScrollEnd!=null&&R("scrollend",e),l.onClick!=null&&(e.onclick=be),e=!0):e=!1,e||_a(t,!0)}function Ui(t){for(mt=t.return;mt;)switch(mt.tag){case 5:case 31:case 13:te=!1;return;case 27:case 3:te=!0;return;default:mt=mt.return}}function Tl(t){if(t!==mt)return!1;if(!M)return Ui(t),M=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Dr(t.type,t.memoizedProps)),a=!a),a&&W&&_a(t),Ui(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(317));W=xm(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(317));W=xm(t)}else e===27?(e=W,Da(t.type)?(t=Ur,Ur=null,W=t):W=e):W=mt?ee(t.stateNode.nextSibling):null;return!0}function ka(){W=mt=null,M=!1}function oo(){var t=va;return t!==null&&(Ct===null?Ct=t:Ct.push.apply(Ct,t),va=null),t}function lu(t){va===null?va=[t]:va.push(t)}var Ko=Ne(null),ul=null,Ue=null;function ra(t,e,a){$(Ko,e._currentValue),e._currentValue=a}function Ye(t){t._currentValue=Ko.current,ht(Ko)}function fi(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function ko(t,e,a,l){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var u=n.dependencies;if(u!==null){var i=n.child;u=u.firstContext;t:for(;u!==null;){var c=u;u=n;for(var o=0;o<e.length;o++)if(c.context===e[o]){u.lanes|=a,c=u.alternate,c!==null&&(c.lanes|=a),fi(u.return,a,t),l||(i=null);break t}u=c.next}}else if(n.tag===18){if(i=n.return,i===null)throw Error(b(341));i.lanes|=a,u=i.alternate,u!==null&&(u.lanes|=a),fi(i,a,t),i=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,i=n.alternate,i!==null&&(i.lanes|=a),fi(n.return,a,t),i=n.child,i=i!==null?i.sibling:null):i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===t){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}}function Ja(t,e,a,l){t=null;for(var n=e,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var i=n.alternate;if(i===null)throw Error(b(387));if(i=i.memoizedProps,i!==null){var c=n.type;jt(n.pendingProps.value,i.value)||(t!==null?t.push(c):t=[c])}}else if(n===Ni.current){if(i=n.alternate,i===null)throw Error(b(387));i.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(nn):t=[nn])}n=n.return}return t!==null&&ko(e,t,a,l),e.flags|=262144,t!==null}function wi(t){for(t=t.firstContext;t!==null;){if(!jt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Fa(t){ul=t,Ue=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function pt(t){return w0(ul,t)}function ku(t,e){return ul===null&&Fa(t),w0(t,e)}function w0(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Ue===null){if(t===null)throw Error(b(308));Ue=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ue=Ue.next=e;return a}var fh=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},dh=rt.unstable_scheduleCallback,mh=rt.unstable_NormalPriority,ut={$$typeof:ye,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ir(){return{controller:new fh,data:new Map,refCount:0}}function Su(t){t.refCount--,t.refCount===0&&dh(mh,function(){t.controller.abort()})}function Md(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var l=e[t];a.indexOf(l)===-1&&a.push(l)}}}var Bn=null;function vh(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Vn=null,Jo=0,Wa=0,Xl=null;function gh(t,e){if(Vn===null){var a=Vn=[];Jo=0,Wa=xs(),Xl={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Jo++,e.then(Rd,Rd),e}function Rd(){if(--Jo===0&&(Bn=null,Vn!==null)){Xl!==null&&(Xl.status="fulfilled");var t=Vn;Vn=null,Wa=0,Xl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function ph(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var n=0;n<a.length;n++)(0,a[n])(e)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Ud=O.S;O.S=function(t,e){if(Iv=Xt(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&gh(t,e),Bn!==null)for(var a=en;a!==null;)Md(a,Bn),a=a.next;if(a=t.types,a!==null){for(var l=en;l!==null;)Md(l,a),l=l.next;if(Wa!==0){l=Bn,l===null&&(l=Bn=[]);for(var n=0;n<a.length;n++){var u=a[n];l.indexOf(u)===-1&&l.push(u)}}}Ud!==null&&Ud(t,e)};var Za=Ne(null);function Pr(){var t=Za.current;return t!==null?t:j.pooledCache}function di(t,e){e===null?$(Za,Za.current):$(Za,e.pool)}function Y0(){var t=Pr();return t===null?null:{parent:ut._currentValue,pool:t}}var sn=Error(b(460)),ts=Error(b(474)),oc=Error(b(542)),Yi={then:function(){}};function wd(t){return t=t.status,t==="fulfilled"||t==="rejected"}function H0(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(be,be),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Hd(t),t===void 0&&!("reason"in e)?Error(b(600)):t;default:if(typeof e.status=="string")e.then(be,be);else{if(t=j,t!==null&&100<t.shellSuspendCounter)throw Error(b(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var n=e;n.status="fulfilled",n.value=l}},function(l){if(e.status==="pending"){var n=e;n.status="rejected",n.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Hd(t),t}throw ja=e,sn}}function qa(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ja=a,sn):a}}var ja=null;function Yd(){if(ja===null)throw Error(b(459));var t=ja;return ja=null,t}function Hd(t){if(t===sn||t===oc)throw Error(b(483))}var Vl=null,nu=0;function Ju(t){var e=nu;return nu+=1,Vl===null&&(Vl=[]),H0(Vl,t,e)}function ea(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Fu(t,e){throw e.$$typeof===Wg?Error(b(525)):(t=Object.prototype.toString.call(e),Error(b(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function B0(t){function e(v,d){if(t){var p=v.deletions;p===null?(v.deletions=[d],v.flags|=16):p.push(d)}}function a(v,d){if(!t)return null;for(;d!==null;)e(v,d),d=d.sibling;return null}function l(v){for(var d=new Map;v!==null;)v.key===null?d.set(v.index,v):d.set(v.key,v),v=v.sibling;return d}function n(v,d){return v=we(v,d),v.index=0,v.sibling=null,v}function u(v,d,p){return v.index=p,t?(p=v.alternate,p!==null?(p=p.index,p<d?(v.flags|=2,d):p):(v.flags|=134217730,d)):(v.flags|=1048576,d)}function i(v){return t&&v.alternate===null&&(v.flags|=134217730),v}function c(v,d,p,h){return d===null||d.tag!==6?(d=io(p,v.mode,h),d.return=v,d):(d=n(d,p),d.return=v,d)}function o(v,d,p,h){var E=p.type;return E===Ol?(v=f(v,d,p.props.children,h,p.key),ea(v,p),v):d!==null&&(d.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===na&&qa(E)===d.type)?(d=n(d,p.props),ea(d,p),d.return=v,d):(d=si(p.type,p.key,p.props,null,v.mode,h),ea(d,p),d.return=v,d)}function r(v,d,p,h){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=co(p,v.mode,h),d.return=v,d):(d=n(d,p.children||[]),d.return=v,d)}function f(v,d,p,h,E){return d===null||d.tag!==7?(d=Qa(p,v.mode,h,E),d.return=v,d):(d=n(d,p),d.return=v,d)}function g(v,d,p){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=io(""+d,v.mode,p),d.return=v,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Lu:return p=si(d.type,d.key,d.props,null,v.mode,p),ea(p,d),p.return=v,p;case wn:return d=co(d,v.mode,p),d.return=v,d;case na:return d=qa(d),g(v,d,p)}if(Yn(d)||An(d))return d=Qa(d,v.mode,p,null),d.return=v,d;if(typeof d.then=="function")return g(v,Ju(d),p);if(d.$$typeof===ye)return g(v,ku(v,d),p);Fu(v,d)}return null}function s(v,d,p,h){var E=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return E!==null?null:c(v,d,""+p,h);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Lu:return p.key===E?o(v,d,p,h):null;case wn:return p.key===E?r(v,d,p,h):null;case na:return p=qa(p),s(v,d,p,h)}if(Yn(p)||An(p))return E!==null?null:f(v,d,p,h,null);if(typeof p.then=="function")return s(v,d,Ju(p),h);if(p.$$typeof===ye)return s(v,d,ku(v,p),h);Fu(v,p)}return null}function m(v,d,p,h,E){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return v=v.get(p)||null,c(d,v,""+h,E);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Lu:return v=v.get(h.key===null?p:h.key)||null,o(d,v,h,E);case wn:return v=v.get(h.key===null?p:h.key)||null,r(d,v,h,E);case na:return h=qa(h),m(v,d,p,h,E)}if(Yn(h)||An(h))return v=v.get(p)||null,f(d,v,h,E,null);if(typeof h.then=="function")return m(v,d,p,Ju(h),E);if(h.$$typeof===ye)return m(v,d,p,ku(d,h),E);Fu(d,h)}return null}function y(v,d,p,h){for(var E=null,D=null,z=d,x=d=0,k=null;z!==null&&x<p.length;x++){z.index>x?(k=z,z=null):k=z.sibling;var w=s(v,z,p[x],h);if(w===null){z===null&&(z=k);break}t&&z&&w.alternate===null&&e(v,z),d=u(w,d,x),D===null?E=w:D.sibling=w,D=w,z=k}if(x===p.length)return a(v,z),M&&Re(v,x),E;if(z===null){for(;x<p.length;x++)z=g(v,p[x],h),z!==null&&(d=u(z,d,x),D===null?E=z:D.sibling=z,D=z);return M&&Re(v,x),E}for(z=l(z);x<p.length;x++)k=m(z,v,x,p[x],h),k!==null&&(t&&(w=k.alternate,w!==null&&z.delete(w.key===null?x:w.key)),d=u(k,d,x),D===null?E=k:D.sibling=k,D=k);return t&&z.forEach(function(se){return e(v,se)}),M&&Re(v,x),E}function S(v,d,p,h){if(p==null)throw Error(b(151));for(var E=null,D=null,z=d,x=d=0,k=null,w=p.next();z!==null&&!w.done;x++,w=p.next()){z.index>x?(k=z,z=null):k=z.sibling;var se=s(v,z,w.value,h);if(se===null){z===null&&(z=k);break}t&&z&&se.alternate===null&&e(v,z),d=u(se,d,x),D===null?E=se:D.sibling=se,D=se,z=k}if(w.done)return a(v,z),M&&Re(v,x),E;if(z===null){for(;!w.done;x++,w=p.next())w=g(v,w.value,h),w!==null&&(d=u(w,d,x),D===null?E=w:D.sibling=w,D=w);return M&&Re(v,x),E}for(z=l(z);!w.done;x++,w=p.next())w=m(z,v,x,w.value,h),w!==null&&(t&&(k=w.alternate,k!==null&&z.delete(k.key===null?x:k.key)),d=u(w,d,x),D===null?E=w:D.sibling=w,D=w);return t&&z.forEach(function(Uu){return e(v,Uu)}),M&&Re(v,x),E}function _(v,d,p,h){if(typeof p=="object"&&p!==null&&p.type===Ol&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Lu:t:{for(var E=p.key;d!==null;){if(d.key===E){if(E=p.type,E===Ol){if(d.tag===7){a(v,d.sibling),h=n(d,p.props.children),ea(h,p),h.return=v,v=h;break t}}else if(d.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===na&&qa(E)===d.type){a(v,d.sibling),h=n(d,p.props),ea(h,p),h.return=v,v=h;break t}a(v,d);break}else e(v,d);d=d.sibling}p.type===Ol?(h=Qa(p.props.children,v.mode,h,p.key),ea(h,p),h.return=v,v=h):(h=si(p.type,p.key,p.props,null,v.mode,h),ea(h,p),h.return=v,v=h)}return i(v);case wn:t:{for(E=p.key;d!==null;){if(d.key===E)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){a(v,d.sibling),h=n(d,p.children||[]),h.return=v,v=h;break t}else{a(v,d);break}else e(v,d);d=d.sibling}h=co(p,v.mode,h),h.return=v,v=h}return i(v);case na:return p=qa(p),_(v,d,p,h)}if(Yn(p))return y(v,d,p,h);if(An(p)){if(E=An(p),typeof E!="function")throw Error(b(150));return p=E.call(p),S(v,d,p,h)}if(typeof p.then=="function")return _(v,d,Ju(p),h);if(p.$$typeof===ye)return _(v,d,ku(v,p),h);Fu(v,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,d!==null&&d.tag===6?(a(v,d.sibling),h=n(d,p),h.return=v,v=h):(a(v,d),h=io(p,v.mode,h),h.return=v,v=h),i(v)):a(v,d)}return function(v,d,p,h){try{nu=0;var E=_(v,d,p,h);return Vl=null,E}catch(z){if(z===sn||z===oc)throw z;var D=Rt(29,z,null,v.mode);return D.lanes=h,D.return=v,D}}}var $a=B0(!0),q0=B0(!1),ua=!1;function es(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fo(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function pa(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(q&2)!==0){var n=l.pending;return n===null?e.next=e:(e.next=n.next,n.next=e),l.pending=e,e=Mi(t),D0(t,null,a),e}return ic(t,l,e,a),Mi(t)}function Qn(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,e0(t,a)}}function ro(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var i={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?n=u=i:u=u.next=i,a=a.next}while(a!==null);u===null?n=u=e:u=u.next=e}else n=u=e;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Wo=!1;function Zn(){if(Wo){var t=Xl;if(t!==null)throw t}}function jn(t,e,a,l){Wo=!1;var n=t.updateQueue;ua=!1;var u=n.firstBaseUpdate,i=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var o=c,r=o.next;o.next=null,i===null?u=r:i.next=r,i=o;var f=t.alternate;f!==null&&(f=f.updateQueue,c=f.lastBaseUpdate,c!==i&&(c===null?f.firstBaseUpdate=r:c.next=r,f.lastBaseUpdate=o))}if(u!==null){var g=n.baseState;i=0,f=r=o=null,c=u;do{var s=c.lane&-536870913,m=s!==c.lane;if(m?(Y&s)===s:(l&s)===s){s!==0&&s===Wa&&(Wo=!0),f!==null&&(f=f.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var y=t,S=c;s=e;var _=a;switch(S.tag){case 1:if(y=S.payload,typeof y=="function"){g=y.call(_,g,s);break t}g=y;break t;case 3:y.flags=y.flags&-65537|128;case 0:if(y=S.payload,s=typeof y=="function"?y.call(_,g,s):y,s==null)break t;g=K({},g,s);break t;case 2:ua=!0}}s=c.callback,s!==null&&(t.flags|=64,m&&(t.flags|=8192),m=n.callbacks,m===null?n.callbacks=[s]:m.push(s))}else m={lane:s,tag:c.tag,payload:c.payload,callback:c.callback,next:null},f===null?(r=f=m,o=g):f=f.next=m,i|=s;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;m=c,c=m.next,m.next=null,n.lastBaseUpdate=m,n.shared.pending=null}}while(!0);f===null&&(o=g),n.baseState=o,n.firstBaseUpdate=r,n.lastBaseUpdate=f,u===null&&(n.shared.lanes=0),Oa|=i,t.lanes=i,t.memoizedState=g}}function L0(t,e){if(typeof t!="function")throw Error(b(191,t));t.call(e)}function G0(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)L0(a[t],e)}var Na=Ne(null),Hi=Ne(0);function Bd(t,e){t=Xe,$(Hi,t),$(Na,e),Xe=t|e.baseLanes}function $o(){$(Hi,Xe),$(Na,Na.current)}function as(){Xe=Hi.current,ht(Na),ht(Hi)}var St=Ne(null),zt=null;function ha(t){var e=t.alternate;$(yt,yt.current&1),$(St,t),zt===null&&(e===null||Na.current!==null||e.memoizedState!==null)&&(zt=t)}function Io(t){$(yt,yt.current),$(St,t),zt===null&&(zt=t)}function X0(t){t.tag===22?($(yt,yt.current),$(St,t),zt===null&&(zt=t)):ya()}function ya(){$(yt,yt.current),$(St,St.current)}function qt(t){ht(St),zt===t&&(zt=null),ht(yt)}var yt=Ne(0);function uu(t,e){$(St,St.current),$(yt,e)}function ls(t){ht(yt),ht(St),zt===t&&(zt=null)}function Bi(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Rr(a)||Cs(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var qe=0,C=null,Z=null,nt=null,qi=!1,Ql=!1,Ia=!1,Li=0,iu=0,Zl=null,hh=0;function et(){throw Error(b(321))}function ns(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!jt(t[a],e[a]))return!1;return!0}function us(t,e,a,l,n,u){return qe=u,C=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,O.H=t===null||t.memoizedState===null?yv:bv,Ia=!1,u=a(l,n),Ia=!1,Ql&&(u=Q0(e,a,l,n)),V0(t),u}function V0(t){O.H=Gi;var e=Z!==null&&Z.next!==null;if(qe=0,nt=Z=C=null,qi=!1,iu=0,Zl=null,e)throw Error(b(300));t===null||it||(t=t.dependencies,t!==null&&wi(t)&&(it=!0))}function Q0(t,e,a,l){C=t;var n=0;do{if(Ql&&(Zl=null),iu=0,Ql=!1,25<=n)throw Error(b(301));if(n+=1,nt=Z=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}O.H=Nh,u=e(a,l)}while(Ql);return u}function yh(){var t=O.H,e=t.useState()[0];return e=typeof e.then=="function"?Tu(e):e,t=t.useState()[0],(Z!==null?Z.memoizedState:null)!==t&&(C.flags|=1024),e}function is(){var t=Li!==0;return Li=0,t}function cs(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function os(t){if(qi){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}qi=!1}qe=0,nt=Z=C=null,Ql=!1,iu=Li=0,Zl=null}function Ot(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?C.memoizedState=nt=t:nt=nt.next=t,nt}function lt(){if(Z===null){var t=C.alternate;t=t!==null?t.memoizedState:null}else t=Z.next;var e=nt===null?C.memoizedState:nt.next;if(e!==null)nt=e,Z=t;else{if(t===null)throw C.alternate===null?Error(b(467)):Error(b(310));Z=t,t={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},nt===null?C.memoizedState=nt=t:nt=nt.next=t}return nt}function rc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tu(t){var e=iu;return iu+=1,Zl===null&&(Zl=[]),t=H0(Zl,t,e),e=C,(nt===null?e.memoizedState:nt.next)===null&&(e=e.alternate,O.H=e===null||e.memoizedState===null?yv:bv),t}function sc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Tu(t);if(t.$$typeof===Pg)return;if(t.$$typeof===ye)return pt(t)}throw Error(b(438,String(t)))}function rs(t){var e=null,a=C.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=C.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(n){return n.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=rc(),C.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=Ig;return e.index++,a}function Le(t,e){return typeof e=="function"?e(t):e}function mi(t){var e=lt();return ss(e,Z,t)}function ss(t,e,a){var l=t.queue;if(l===null)throw Error(b(311));l.lastRenderedReducer=a;var n=t.baseQueue,u=l.pending;if(u!==null){if(n!==null){var i=n.next;n.next=u.next,u.next=i}e.baseQueue=n=u,l.pending=null}if(u=t.baseState,n===null)t.memoizedState=u;else{e=n.next;var c=i=null,o=null,r=e,f=!1;do{var g=r.lane&-536870913;if(g!==r.lane?(Y&g)===g:(qe&g)===g){var s=r.revertLane;if(s===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),g===Wa&&(f=!0);else if((qe&s)===s){r=r.next,s===Wa&&(f=!0);continue}else g={lane:0,revertLane:r.revertLane,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=g,i=u):o=o.next=g,C.lanes|=s,Oa|=s;g=r.action,Ia&&a(u,g),u=r.hasEagerState?r.eagerState:a(u,g)}else s={lane:g,revertLane:r.revertLane,gesture:r.gesture,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=s,i=u):o=o.next=s,C.lanes|=g,Oa|=g;r=r.next}while(r!==null&&r!==e);if(o===null?i=u:o.next=c,!jt(u,t.memoizedState)&&(it=!0,f&&(a=Xl,a!==null)))throw a;t.memoizedState=u,t.baseState=i,t.baseQueue=o,l.lastRenderedState=u}return n===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function so(t){var e=lt(),a=e.queue;if(a===null)throw Error(b(311));a.lastRenderedReducer=t;var l=a.dispatch,n=a.pending,u=e.memoizedState;if(n!==null){a.pending=null;var i=n=n.next;do u=t(u,i.action),i=i.next;while(i!==n);jt(u,e.memoizedState)||(it=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),a.lastRenderedState=u}return[u,l]}function Z0(t,e,a){var l=C,n=lt(),u=M;if(u){if(a===void 0)throw Error(b(407));a=a()}else a=e();var i=!jt((Z||n).memoizedState,a);if(i&&(n.memoizedState=a,it=!0),n=n.queue,fs(k0.bind(null,l,n,t),[t]),t=n.getSnapshot!==e||i||nt!==null&&(nt.memoizedState.tag&1)!==0,$l(t?9:8,{destroy:void 0},K0.bind(null,l,n,a,e),null),t){if(l.flags|=2048,j===null)throw Error(b(349));u||(qe&127)!==0||j0(l,e,a)}return a}function j0(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=C.updateQueue,e===null?(e=rc(),C.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function K0(t,e,a,l){e.value=a,e.getSnapshot=l,J0(e)&&F0(t)}function k0(t,e,a){return a(function(){J0(e)&&F0(t)})}function J0(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!jt(t,a)}catch{return!0}}function F0(t){var e=nl(t,2);e!==null&&Ut(e,t,2)}function Po(t){var e=Ot();if(typeof t=="function"){var a=t;if(t=a(),Ia){ca(!0);try{a()}finally{ca(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Le,lastRenderedState:t},e}function W0(t,e,a,l){return t.baseState=a,ss(t,Z,typeof l=="function"?l:Le)}function bh(t,e,a,l,n){if(dc(t))throw Error(b(485));if(t=e.action,t!==null){var u={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};O.T!==null?a(!0):u.isTransition=!1,l(u),a=e.pending,a===null?(u.next=e.pending=u,$0(e,u)):(u.next=a.next,e.pending=a.next=u)}}function $0(t,e){var a=e.action,l=e.payload,n=t.state;if(e.isTransition){var u=O.T,i={};i.types=u!==null?u.types:null,O.T=i;try{var c=a(n,l),o=O.S;o!==null&&o(i,c),qd(t,e,c)}catch(r){tr(t,e,r)}finally{u!==null&&i.types!==null&&(u.types=i.types),O.T=u}}else try{u=a(n,l),qd(t,e,u)}catch(r){tr(t,e,r)}}function qd(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Ld(t,e,l)},function(l){return tr(t,e,l)}):Ld(t,e,a)}function Ld(t,e,a){e.status="fulfilled",e.value=a,I0(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,$0(t,a)))}function tr(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,I0(e),e=e.next;while(e!==l)}t.action=null}function I0(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function P0(t,e){return e}function Gd(t,e){if(M){var a=j.formState;if(a!==null){t:{var l=C;if(M){if(W){e:{for(var n=W,u=te;n.nodeType!==8;){if(!u){n=null;break e}if(n=ee(n.nextSibling),n===null){n=null;break e}}u=n.data,n=u==="F!"||u==="F"?n:null}if(n){W=ee(n.nextSibling),l=n.data==="F!";break t}}_a(l)}l=!1}l&&(e=a[0])}}return a=Ot(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:P0,lastRenderedState:e},a.queue=l,a=gv.bind(null,C,l),l.dispatch=a,l=Po(!1),u=gs.bind(null,C,!1,l.queue),l=Ot(),n={state:e,dispatch:null,action:t,pending:null},l.queue=n,a=bh.bind(null,C,n,u,a),n.dispatch=a,l.memoizedState=t,[e,a,!1]}function Xd(t){var e=lt();return tv(e,Z,t)}function tv(t,e,a){if(e=ss(t,e,P0)[0],t=mi(Le)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=Tu(e)}catch(i){throw i===sn?oc:i}else l=e;e=lt();var n=e.queue,u=n.dispatch;return a!==e.memoizedState&&(C.flags|=2048,$l(9,{destroy:void 0},Sh.bind(null,n,a),null)),[l,u,t]}function Sh(t,e){t.action=e}function Vd(t){var e=lt(),a=Z;if(a!==null)return tv(e,a,t);lt(),e=e.memoizedState,a=lt();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function $l(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=C.updateQueue,e===null&&(e=rc(),C.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function ev(){return lt().memoizedState}function vi(t,e,a,l){var n=Ot();C.flags|=t,n.memoizedState=$l(1|e,{destroy:void 0},a,l===void 0?null:l)}function fc(t,e,a,l){var n=lt();l=l===void 0?null:l;var u=n.memoizedState.inst;Z!==null&&l!==null&&ns(l,Z.memoizedState.deps)?n.memoizedState=$l(e,u,a,l):(C.flags|=t,n.memoizedState=$l(1|e,u,a,l))}function Qd(t,e){vi(8390656,8,t,e)}function fs(t,e){fc(2048,8,t,e)}function Th(t){C.flags|=4;var e=C.updateQueue;if(e===null)e=rc(),C.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function av(t){var e=lt().memoizedState;return Th({ref:e,nextImpl:t}),function(){if((q&2)!==0)throw Error(b(440));return e.impl.apply(void 0,arguments)}}function lv(t,e){return fc(4,2,t,e)}function nv(t,e){return fc(4,4,t,e)}function uv(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function iv(t,e,a){a=a!=null?a.concat([t]):null,fc(4,4,uv.bind(null,e,t),a)}function ds(){}function cv(t,e){var a=lt();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&ns(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function ov(t,e){var a=lt();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&ns(e,l[1]))return l[0];if(l=t(),Ia){ca(!0);try{t()}finally{ca(!1)}}return a.memoizedState=[l,e],l}function ms(t,e,a){return a===void 0||(qe&1073741824)!==0&&(Y&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=t1(),C.lanes|=t,Oa|=t,a)}function rv(t,e,a,l){return jt(a,e)?a:Na.current!==null?(t=ms(t,a,l),jt(t,e)||(it=!0),t):(qe&106)===0||(qe&1073741824)!==0&&(Y&261930)===0?(it=!0,t.memoizedState=a):(t=t1(),C.lanes|=t,Oa|=t,e)}function sv(t,e,a,l,n){var u=L.p;L.p=u!==0&&8>u?u:8;var i=O.T,c={};c.types=i!==null?i.types:null,O.T=c,gs(t,!1,e,a);try{var o=n(),r=O.S;if(r!==null&&r(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var f=ph(o,l);Kn(t,e,f,Zt(t))}else Kn(t,e,l,Zt(t))}catch(g){Kn(t,e,{then:function(){},status:"rejected",reason:g},Zt())}finally{L.p=u,i!==null&&c.types!==null&&(i.types=c.types),O.T=i}}function Eh(){}function er(t,e,a,l){if(t.tag!==5)throw Error(b(476));var n=fv(t).queue;sv(t,n,e,Va,a===null?Eh:function(){return dv(t),a(l)})}function fv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Va,baseState:Va,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Le,lastRenderedState:Va},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Le,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function dv(t){var e=fv(t);e.next===null&&(e=t.alternate.memoizedState),Kn(t,e.next.queue,{},Zt())}function vs(){return pt(nn)}function mv(){return lt().memoizedState}function vv(){return lt().memoizedState}function zh(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Zt();t=ga(a);var l=pa(e,t,a);l!==null&&(Ut(l,e,a),Qn(l,e,a)),e={cache:Ir()},t.payload=e;return}e=e.return}}function _h(t,e,a){var l=Zt();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dc(t)?pv(e,a):(a=Fr(t,e,a,l),a!==null&&(Ut(a,t,l),hv(a,e,l)))}function gv(t,e,a){var l=Zt();Kn(t,e,a,l)}function Kn(t,e,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(dc(t))pv(e,n);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var i=e.lastRenderedState,c=u(i,a);if(n.hasEagerState=!0,n.eagerState=c,jt(c,i))return ic(t,e,n,0),j===null&&uc(),!1}catch{}if(a=Fr(t,e,n,l),a!==null)return Ut(a,t,l),hv(a,e,l),!0}return!1}function gs(t,e,a,l){if(l={lane:2,revertLane:xs(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},dc(t)){if(e)throw Error(b(479))}else e=Fr(t,a,l,2),e!==null&&Ut(e,t,2)}function dc(t){var e=t.alternate;return t===C||e!==null&&e===C}function pv(t,e){Ql=qi=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function hv(t,e,a){if((a&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,e0(t,a)}}var Gi={readContext:pt,use:sc,useCallback:et,useContext:et,useEffect:et,useImperativeHandle:et,useLayoutEffect:et,useInsertionEffect:et,useMemo:et,useReducer:et,useRef:et,useState:et,useDebugValue:et,useDeferredValue:et,useTransition:et,useSyncExternalStore:et,useId:et,useHostTransitionStatus:et,useFormState:et,useActionState:et,useOptimistic:et,useMemoCache:et,useCacheRefresh:et,useEffectEvent:et},yv={readContext:pt,use:sc,useCallback:function(t,e){return Ot().memoizedState=[t,e===void 0?null:e],t},useContext:pt,useEffect:Qd,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,vi(4194308,4,uv.bind(null,e,t),a)},useLayoutEffect:function(t,e){return vi(4194308,4,t,e)},useInsertionEffect:function(t,e){vi(4,2,t,e)},useMemo:function(t,e){var a=Ot();e=e===void 0?null:e;var l=t();if(Ia){ca(!0);try{t()}finally{ca(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=Ot();if(a!==void 0){var n=a(e);if(Ia){ca(!0);try{a(e)}finally{ca(!1)}}}else n=e;return l.memoizedState=l.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},l.queue=t,t=t.dispatch=_h.bind(null,C,t),[l.memoizedState,t]},useRef:function(t){var e=Ot();return t={current:t},e.memoizedState=t},useState:function(t){t=Po(t);var e=t.queue,a=gv.bind(null,C,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:ds,useDeferredValue:function(t,e){var a=Ot();return ms(a,t,e)},useTransition:function(){var t=Po(!1);return t=sv.bind(null,C,t.queue,!0,!1),Ot().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=C,n=Ot();if(M){if(a===void 0)throw Error(b(407));a=a()}else{if(a=e(),j===null)throw Error(b(349));(Y&127)!==0||j0(l,e,a)}n.memoizedState=a;var u={value:a,getSnapshot:e};return n.queue=u,Qd(k0.bind(null,l,u,t),[t]),l.flags|=2048,$l(9,{destroy:void 0},K0.bind(null,l,u,a,e),null),a},useId:function(){var t=Ot(),e=j.identifierPrefix;if(M){var a=Te,l=Se;a=(l&~(1<<32-Qt(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Li++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=hh++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:vs,useFormState:Gd,useActionState:Gd,useOptimistic:function(t){var e=Ot();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=gs.bind(null,C,!0,a),a.dispatch=e,[t,e]},useMemoCache:rs,useCacheRefresh:function(){return Ot().memoizedState=zh.bind(null,C)},useEffectEvent:function(t){var e=Ot(),a={impl:t};return e.memoizedState=a,function(){if((q&2)!==0)throw Error(b(440));return a.impl.apply(void 0,arguments)}}},bv={readContext:pt,use:sc,useCallback:cv,useContext:pt,useEffect:fs,useImperativeHandle:iv,useInsertionEffect:lv,useLayoutEffect:nv,useMemo:ov,useReducer:mi,useRef:ev,useState:function(){return mi(Le)},useDebugValue:ds,useDeferredValue:function(t,e){var a=lt();return rv(a,Z.memoizedState,t,e)},useTransition:function(){var t=mi(Le)[0],e=lt().memoizedState;return[typeof t=="boolean"?t:Tu(t),e]},useSyncExternalStore:Z0,useId:mv,useHostTransitionStatus:vs,useFormState:Xd,useActionState:Xd,useOptimistic:function(t,e){var a=lt();return W0(a,Z,t,e)},useMemoCache:rs,useCacheRefresh:vv,useEffectEvent:av},Nh={readContext:pt,use:sc,useCallback:cv,useContext:pt,useEffect:fs,useImperativeHandle:iv,useInsertionEffect:lv,useLayoutEffect:nv,useMemo:ov,useReducer:so,useRef:ev,useState:function(){return so(Le)},useDebugValue:ds,useDeferredValue:function(t,e){var a=lt();return Z===null?ms(a,t,e):rv(a,Z.memoizedState,t,e)},useTransition:function(){var t=so(Le)[0],e=lt().memoizedState;return[typeof t=="boolean"?t:Tu(t),e]},useSyncExternalStore:Z0,useId:mv,useHostTransitionStatus:vs,useFormState:Vd,useActionState:Vd,useOptimistic:function(t,e){var a=lt();return Z!==null?W0(a,Z,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:rs,useCacheRefresh:vv,useEffectEvent:av};function fo(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:K({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ar={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=Zt(),n=ga(l);n.payload=e,a!=null&&(n.callback=a),e=pa(t,n,l),e!==null&&(Ut(e,t,l),Qn(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=Zt(),n=ga(l);n.tag=1,n.payload=e,a!=null&&(n.callback=a),e=pa(t,n,l),e!==null&&(Ut(e,t,l),Qn(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Zt(),l=ga(a);l.tag=2,e!=null&&(l.callback=e),e=pa(t,l,a),e!==null&&(Ut(e,t,a),Qn(e,t,a))}};function Zd(t,e,a,l,n,u,i){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,u,i):e.prototype&&e.prototype.isPureReactComponent?!eu(a,l)||!eu(n,u):!0}function jd(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&ar.enqueueReplaceState(e,e.state,null)}function Pa(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=K({},a));for(var n in t)a[n]===void 0&&(a[n]=t[n])}return a}function Sv(t){Ci(t)}function Tv(t){console.error(t)}function Ev(t){Ci(t)}function Xi(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Kd(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function lr(t,e,a){return a=ga(a),a.tag=3,a.payload={element:null},a.callback=function(){Xi(t,e)},a}function zv(t){return t=ga(t),t.tag=3,t}function _v(t,e,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var u=l.value;t.payload=function(){return n(u)},t.callback=function(){Kd(e,a,l)}}var i=a.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Kd(e,a,l),typeof n!="function"&&(ba===null?ba=new Set([this]):ba.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function xh(t,e,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&Ja(e,a,n,!0),a=St.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zt===null?Fi():a.alternate===null&&at===0&&(at=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===Yi?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),bo(t,l,n)),!1;case 22:return a.flags|=65536,l===Yi?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),bo(t,l,n)),!1}throw Error(b(435,a.tag))}return bo(t,l,n),Fi(),!1}if(M)return e=St.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=n,l!==jo&&(t=Error(b(422),{cause:l}),lu(Pt(t,a)))):(l!==jo&&(e=Error(b(423),{cause:l}),lu(Pt(e,a))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,l=Pt(l,a),n=lr(t.stateNode,l,n),ro(t,n),at!==4&&(at=2)),!1;var u=Error(b(520),{cause:l});if(u=Pt(u,a),Wn===null?Wn=[u]:Wn.push(u),at!==4&&(at=2),e===null)return!0;l=Pt(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=n&-n,a.lanes|=t,t=lr(a.stateNode,l,t),ro(a,t),!1;case 1:if(e=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ba===null||!ba.has(u))))return a.flags|=65536,n&=-n,a.lanes|=n,n=zv(n),_v(n,t,a,l),ro(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ps=Error(b(461)),it=!1;function ct(t,e,a,l){e.child=t===null?q0(e,null,a,l):$a(e,t.child,a,l)}function kd(t,e,a,l,n){a=a.render;var u=e.ref;if("ref"in l){var i={};for(var c in l)c!=="ref"&&(i[c]=l[c])}else i=l;return Fa(e),l=us(t,e,a,i,u,n),c=is(),t!==null&&!it?(cs(t,e,n),Ge(t,e,n)):(M&&c&&cc(e),e.flags|=1,ct(t,e,l,n),e.child)}function Jd(t,e,a,l,n){if(t===null){var u=a.type;return typeof u=="function"&&!Wr(u)&&u.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=u,Nv(t,e,u,l,n)):(t=si(a.type,null,l,e,e.mode,n),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!ys(t,n)){var i=u.memoizedProps;if(a=a.compare,a=a!==null?a:eu,a(i,l)&&t.ref===e.ref)return Ge(t,e,n)}return e.flags|=1,t=we(u,l),t.ref=e.ref,t.return=e,e.child=t}function Nv(t,e,a,l,n){if(t!==null){var u=t.memoizedProps;if(eu(u,l)&&t.ref===e.ref)if(it=!1,e.pendingProps=l=u,ys(t,n))(t.flags&131072)!==0&&(it=!0);else return e.lanes=t.lanes,Ge(t,e,n)}return nr(t,e,a,l,n)}function xv(t,e,a,l){var n=l.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(l=e.child=t.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~u}else l=0,e.child=null;return Fd(t,e,u,a,l)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&di(e,u!==null?u.cachePool:null),u!==null?Bd(e,u):$o(),X0(e);else return l=e.lanes=536870912,Fd(t,e,u!==null?u.baseLanes|a:a,a,l)}else u!==null?(di(e,u.cachePool),Bd(e,u),ya(),e.memoizedState=null):(t!==null&&di(e,null),$o(),ya());return ct(t,e,n,a),e.child}function kn(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Fd(t,e,a,l,n){var u=Pr();return u=u===null?null:{parent:ut._currentValue,pool:u},e.memoizedState={baseLanes:a,cachePool:u},t!==null&&di(e,null),$o(),X0(e),t!==null&&Ja(t,e,l,!0),e.childLanes=n,null}function gi(t,e){return e=mc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Wd(t,e,a){return $a(e,t.child,null,a),t=gi(e,e.pendingProps),t.flags|=2,qt(e),e.memoizedState=null,t}function Oh(t,e,a){var l=e.pendingProps,n=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(M){if(l.mode==="hidden")return t=gi(e,l),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},kn(null,t);if(Io(e),(t=W)?(t=x1(t,te),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:Se,overflow:Te}:null,retryLane:536870912,hydrationErrors:null},a=M0(t),a.return=e,e.child=a,mt=e,W=null)):t=null,t===null)throw _a(e);return e.lanes=536870912,null}return gi(e,l)}var u=t.memoizedState;if(u!==null){var i=u.dehydrated;if(Io(e),n)if(e.flags&256)e.flags&=-257,e=Wd(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(b(558));else if(it||Ja(t,e,a,!1),n=(a&t.childLanes)!==0,it||n){if(Na.current===null){if(l=j,l!==null&&(i=a0(l,a),i!==0&&i!==u.retryLane))throw u.retryLane=i,nl(t,i),Ut(l,t,i),ps;Fi()}e=Wd(t,e,a)}else t=u.treeContext,W=ee(i.nextSibling),mt=e,M=!0,va=null,te=!1,t!==null&&U0(e,t),e=gi(e,l),e.flags|=134221824;return e}return t=we(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function zl(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(b(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function nr(t,e,a,l,n){return Fa(e),a=us(t,e,a,l,void 0,n),l=is(),t!==null&&!it?(cs(t,e,n),Ge(t,e,n)):(M&&l&&cc(e),e.flags|=1,ct(t,e,a,n),e.child)}function $d(t,e,a,l,n,u){return Fa(e),e.updateQueue=null,a=Q0(e,l,a,n),V0(t),l=is(),t!==null&&!it?(cs(t,e,u),Ge(t,e,u)):(M&&l&&cc(e),e.flags|=1,ct(t,e,a,u),e.child)}function Id(t,e,a,l,n){if(Fa(e),e.stateNode===null){var u=wl,i=a.contextType;typeof i=="object"&&i!==null&&(u=pt(i)),u=new a(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=ar,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},es(e),i=a.contextType,u.context=typeof i=="object"&&i!==null?pt(i):wl,u.state=e.memoizedState,i=a.getDerivedStateFromProps,typeof i=="function"&&(fo(e,a,i,l),u.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&ar.enqueueReplaceState(u,u.state,null),jn(e,l,u,n),Zn(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){u=e.stateNode;var c=e.memoizedProps,o=Pa(a,c);u.props=o;var r=u.context,f=a.contextType;i=wl,typeof f=="object"&&f!==null&&(i=pt(f));var g=a.getDerivedStateFromProps;f=typeof g=="function"||typeof u.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,f||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c||r!==i)&&jd(e,u,l,i),ua=!1;var s=e.memoizedState;u.state=s,jn(e,l,u,n),Zn(),r=e.memoizedState,c||s!==r||ua?(typeof g=="function"&&(fo(e,a,g,l),r=e.memoizedState),(o=ua||Zd(e,a,o,l,s,r,i))?(f||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=r),u.props=l,u.state=r,u.context=i,l=o):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,Fo(t,e),i=e.memoizedProps,f=Pa(a,i),u.props=f,g=e.pendingProps,s=u.context,r=a.contextType,o=wl,typeof r=="object"&&r!==null&&(o=pt(r)),c=a.getDerivedStateFromProps,(r=typeof c=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(i!==g||s!==o)&&jd(e,u,l,o),ua=!1,s=e.memoizedState,u.state=s,jn(e,l,u,n),Zn();var m=e.memoizedState;i!==g||s!==m||ua||t!==null&&t.dependencies!==null&&wi(t.dependencies)?(typeof c=="function"&&(fo(e,a,c,l),m=e.memoizedState),(f=ua||Zd(e,a,f,l,s,m,o)||t!==null&&t.dependencies!==null&&wi(t.dependencies))?(r||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,m,o),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,m,o)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&s===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&s===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=m),u.props=l,u.state=m,u.context=o,l=f):(typeof u.componentDidUpdate!="function"||i===t.memoizedProps&&s===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===t.memoizedProps&&s===t.memoizedState||(e.flags|=1024),l=!1)}return u=l,zl(t,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&l?(e.child=$a(e,t.child,null,n),e.child=$a(e,null,a,n)):ct(t,e,a,n),e.memoizedState=u.state,t=e.child):t=Ge(t,e,n),t}function Pd(t,e,a,l){return ka(),e.flags|=256,ct(t,e,a,l),e.child}var ur={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ir(t){return{baseLanes:t,cachePool:Y0()}}function cr(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Gt),t}function Ov(t,e,a){var l=e.pendingProps,n=!1,u=(e.flags&128)!==0,i;if((i=u)||(i=t!==null&&t.memoizedState===null?!1:(yt.current&2)!==0),i&&(n=!0,e.flags&=-129),i=(e.flags&32)!==0,e.flags&=-33,t===null){if(M){if(n?ha(e):ya(),(t=W)?(t=x1(t,te),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:Se,overflow:Te}:null,retryLane:536870912,hydrationErrors:null},a=M0(t),a.return=e,e.child=a,mt=e,W=null)):t=null,t===null)throw _a(e);return Cs(t)?e.lanes=32:e.lanes=536870912,null}return u=l.children,l=l.fallback,n?(ya(),n=e.mode,u=mc({mode:"hidden",children:u},n),l=Qa(l,n,a,null),u.return=e,l.return=e,u.sibling=l,e.child=u,l=e.child,l.memoizedState=ir(a),l.childLanes=cr(t,i,a),e.memoizedState=ur,kn(null,l)):(ha(e),hs(e,u))}var c=t.memoizedState;if(c!==null){var o=c.dehydrated;if(o!==null)return Ah(t,e,u,i,l,o,c,a)}return n?(ya(),n=l.fallback,u=e.mode,c=t.child,o=c.sibling,l=we(c,{mode:"hidden",children:l.children}),l.subtreeFlags=c.subtreeFlags&1206910976,o!==null?n=we(o,n):(n=Qa(n,u,a,null),n.flags|=2),n.return=e,l.return=e,l.sibling=n,e.child=l,kn(null,l),l=e.child,n=t.child.memoizedState,n===null?n=ir(a):(u=n.cachePool,u!==null?(c=ut._currentValue,u=u.parent!==c?{parent:c,pool:c}:u):u=Y0(),n={baseLanes:n.baseLanes|a,cachePool:u}),l.memoizedState=n,l.childLanes=cr(t,i,a),e.memoizedState=ur,kn(t.child,l)):(ha(e),a=t.child,t=a.sibling,a=we(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(i=e.deletions,i===null?(e.deletions=[t],e.flags|=16):i.push(t)),e.child=a,e.memoizedState=null,a)}function hs(t,e){return e=mc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function mc(t,e){return t=Rt(22,t,null,e),t.lanes=0,t}function Wu(t,e,a){return $a(e,t.child,null,a),t=hs(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ah(t,e,a,l,n,u,i,c){if(a)return e.flags&256?(ha(e),e.flags&=-257,Wu(t,e,c)):e.memoizedState!==null?(ya(),e.child=t.child,e.flags|=128,null):(ya(),u=n.fallback,i=e.mode,n=mc({mode:"visible",children:n.children},i),u=Qa(u,i,c,null),u.flags|=2,n.return=e,u.return=e,n.sibling=u,e.child=n,$a(e,t.child,null,c),n=e.child,n.memoizedState=ir(c),n.childLanes=cr(t,l,c),e.memoizedState=ur,kn(null,n));if(ha(e),Cs(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var o=l.dgst;return l=o,l!==""&&(n=Error(b(419)),n.stack="",n.digest=l,lu({value:n,source:null,stack:null})),Wu(t,e,c)}if(it||Ja(t,e,c,!1),l=(c&t.childLanes)!==0,it||l){if(Na.current!==null)return Wu(t,e,c);if(l=j,l!==null&&(n=a0(l,c),n!==0&&n!==i.retryLane))throw i.retryLane=n,nl(t,n),Ut(l,t,n),ps;return Rr(u)||Fi(),Wu(t,e,c)}return Rr(u)?(e.flags|=192,e.child=t.child,null):(t=i.treeContext,W=ee(u.nextSibling),mt=e,M=!0,va=null,te=!1,t!==null&&U0(e,t),e=hs(e,n.children),e.flags|=134221824,e)}function tm(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),fi(t.return,e,a)}function em(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Bi(a)===null&&(e=t),t=t.sibling}return e}function $u(t,e,a,l,n,u){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:u}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=a,i.tailMode=n,i.treeForkCount=u)}function mo(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function or(t,e,a){var l=e.pendingProps,n=l.revealOrder,u=l.tail;l=l.children;var i=yt.current;if(e.flags&128)return uu(e,i),null;var c=(i&2)!==0;if(c?(i=i&1|2,e.flags|=128):i&=1,uu(e,i),n==="backwards"&&t!==null?(mo(t),ct(t,e,l,a),mo(t)):ct(t,e,l,a),l=M?au:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&tm(t,a,e);else if(t.tag===19)tm(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"backwards":a=em(e.child),a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null,mo(e)),$u(e,!0,n,null,u,l);break;case"unstable_legacy-backwards":for(a=null,n=e.child,e.child=null;n!==null;){if(t=n.alternate,t!==null&&Bi(t)===null){e.child=n;break}t=n.sibling,n.sibling=a,a=n,n=t}$u(e,!0,a,null,u,l);break;case"together":$u(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:a=em(e.child),a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null),$u(e,!1,n,a,u,l)}return e.child}function am(t,e,a){var l=e.pendingProps;return ra(e,e.type,l.value),ct(t,e,l.children,a),e.child}function Ge(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Oa|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Ja(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(b(153));if(e.child!==null){for(t=e.child,a=we(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=we(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function ys(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&wi(t)))}function Dh(t,e,a){switch(e.tag){case 3:xi(e,e.stateNode.containerInfo),ra(e,ut,t.memoizedState.cache),ka();break;case 27:case 5:Yo(e);break;case 4:xi(e,e.stateNode.containerInfo);break;case 10:ra(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Io(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return ha(e),e.flags|=128,null;l=Ja(t,e,a,!1);var n=e.child.childLanes;return l||(a&n)!==0?Ov(t,e,a):(ha(e),t=Ge(t,e,a),t!==null?t.sibling:null)}ha(e);break;case 19:if(e.flags&128)return or(t,e,a);if(n=(t.flags&128)!==0,l=(a&e.childLanes)!==0,l||(Ja(t,e,a,!1),l=(a&e.childLanes)!==0),n){if(l)return or(t,e,a);e.flags|=128}if(n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),uu(e,yt.current),l)break;return null;case 22:return e.lanes=0,xv(t,e,a,e.pendingProps);case 24:ra(e,ut,t.memoizedState.cache)}return Ge(t,e,a)}function Av(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)it=!0;else{if(!ys(t,a)&&(e.flags&128)===0)return it=!1,Dh(t,e,a);it=(t.flags&131072)!==0}else it=!1,M&&(e.flags&1048576)!==0&&R0(e,au,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=qa(e.elementType),e.type=t,typeof t=="function")Wr(t)?(l=Pa(t,l),e.tag=1,e=Id(null,e,t,l,a)):(e.tag=0,e=nr(null,e,t,l,a));else{if(t!=null){var n=t.$$typeof;if(n===Br){e.tag=11,e=kd(null,e,t,l,a);break t}else if(n===qr){e.tag=14,e=Jd(null,e,t,l,a);break t}else if(n===ye){e.tag=10,e.type=t,e=am(null,e,a);break t}}throw e=Uo(t)||t,Error(b(306,e,""))}}return e;case 0:return nr(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,n=Pa(l,e.pendingProps),Id(t,e,l,n,a);case 3:t:{if(xi(e,e.stateNode.containerInfo),t===null)throw Error(b(387));l=e.pendingProps;var u=e.memoizedState;n=u.element,Fo(t,e),jn(e,l,null,a);var i=e.memoizedState;if(l=i.cache,ra(e,ut,l),l!==u.cache&&ko(e,[ut],a,!0),Zn(),l=i.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:i.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=Pd(t,e,l,a);break t}else if(l!==n){n=Pt(Error(b(424)),e),lu(n),e=Pd(t,e,l,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,W=ee(t.firstChild),mt=e,M=!0,va=null,te=!0,a=q0(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(ka(),l===n){e=Ge(t,e,a);break t}ct(t,e,l,a)}e=e.child}return e;case 26:return zl(t,e),t===null?(a=Dm(e.type,null,e.pendingProps,null))?e.memoizedState=a:M||(e.stateNode=h1(e.type,e.pendingProps,ma.current,e)):e.memoizedState=Dm(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Yo(e),t===null&&M&&(l=e.stateNode=O1(e.type,e.pendingProps,ma.current),mt=e,te=!0,n=W,Da(e.type)?(Ur=n,W=ee(l.firstChild)):W=n),ct(t,e,e.pendingProps.children,a),zl(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&M&&((n=l=W)&&(l=Ty(l,e.type,e.pendingProps,te),l!==null?(e.stateNode=l,mt=e,W=ee(l.firstChild),te=!1,n=!0):n=!1),n||_a(e)),Yo(e),n=e.type,u=e.pendingProps,i=t!==null?t.memoizedProps:null,l=u.children,Dr(n,u)?l=null:i!==null&&Dr(n,i)&&(e.flags|=32),e.memoizedState!==null&&(n=us(t,e,yh,null,null,a),nn._currentValue=n),zl(t,e),ct(t,e,l,a),e.child;case 6:return t===null&&M&&((t=a=W)&&(a=Ey(a,e.pendingProps,te),a!==null?(e.stateNode=a,mt=e,W=null,t=!0):t=!1),t||_a(e)),null;case 13:return Ov(t,e,a);case 4:return xi(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=$a(e,null,l,a):ct(t,e,l,a),e.child;case 11:return kd(t,e,e.type,e.pendingProps,a);case 7:return l=e.pendingProps,zl(t,e),ct(t,e,l,a),e.child;case 8:return ct(t,e,e.pendingProps.children,a),e.child;case 12:return ct(t,e,e.pendingProps.children,a),e.child;case 10:return am(t,e,a);case 9:return n=e.type._context,l=e.pendingProps.children,Fa(e),n=pt(n),l=l(n),e.flags|=1,ct(t,e,l,a),e.child;case 14:return Jd(t,e,e.type,e.pendingProps,a);case 15:return Nv(t,e,e.type,e.pendingProps,a);case 19:return or(t,e,a);case 31:return Oh(t,e,a);case 22:return xv(t,e,a,e.pendingProps);case 24:return Fa(e),l=pt(ut),t===null?(n=Pr(),n===null&&(n=j,u=Ir(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=a),n=u),e.memoizedState={parent:l,cache:n},es(e),ra(e,ut,n)):((t.lanes&a)!==0&&(Fo(t,e),jn(e,null,null,a),Zn()),n=t.memoizedState,u=e.memoizedState,n.parent!==l?(n={parent:l,cache:l},e.memoizedState=n,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=n),ra(e,ut,l)):(l=u.cache,ra(e,ut,l),l!==n.cache&&ko(e,[ut],a,!0))),ct(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=t===null?18882560:18874368:M&&cc(e),t!==null&&t.memoizedProps.name!==l.name?e.flags|=4194816:zl(t,e),ct(t,e,l.children,a),e.child;case 29:throw e.pendingProps}throw Error(b(156,e.tag))}function Me(t){t.flags|=4}function vo(t,e,a,l,n){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Rm(e,l):Rm(e,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(l1())t.flags|=8192;else throw ja=Yi,ts}else t.flags&=-16777217}function lm(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!M1(e))if(l1())t.flags|=8192;else throw ja=Yi,ts}function Iu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Pm():536870912,t.lanes|=e,Il|=e)}function Cn(t,e){if(!M)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function F(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function Ch(t,e,a){var l=e.pendingProps;switch($r(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return F(e),null;case 1:return F(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Ye(ut),Jl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Tl(e)?Me(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,oo())),F(e),null;case 26:var n=e.type,u=e.memoizedState;return t===null?(Me(e),u!==null?(F(e),lm(e,u)):(F(e),vo(e,n,null,l,a))):u?u!==t.memoizedState?(Me(e),F(e),lm(e,u)):(F(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&Me(e),F(e),vo(e,n,t,l,a)),null;case 27:if(Oi(e),a=ma.current,n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Me(e);else{if(!l){if(e.stateNode===null)throw Error(b(166));return F(e),e.subtreeFlags&=-33554433,null}t=Ee.current,Tl(e)?Cd(e,t):(t=O1(n,l,a),e.stateNode=t,Me(e))}return F(e),e.subtreeFlags&=-33554433,null;case 5:if(Oi(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Me(e);else{if(!l){if(e.stateNode===null)throw Error(b(166));return F(e),e.subtreeFlags&=-33554433,null}if(u=Ee.current,Tl(e))Cd(e,u);else{var i=ru(ma.current);switch(u){case 1:u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":u=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":u=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":u=i.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?i.createElement("select",{is:l.is}):i.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?i.createElement(n,{is:l.is}):i.createElement(n)}}u[gt]=e,u[Yt]=l;t:for(i=e.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;i=i.return}i.sibling.return=i.return,i=i.sibling}e.stateNode=u;t:switch(bt(u,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Me(e)}}return F(e),e.subtreeFlags&=-33554433,vo(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&Me(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(b(166));if(t=ma.current,Tl(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,n=mt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}t[gt]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||g1(t.nodeValue,a)),t||_a(e,!0)}else t=ru(t).createTextNode(l),t[gt]=e,e.stateNode=t}return F(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=Tl(e),a!==null){if(t===null){if(!l)throw Error(b(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(557));t[gt]=e}else ka(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;F(e),t=!1}else a=oo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(qt(e),e):(qt(e),null);if((e.flags&128)!==0)throw Error(b(558))}return F(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=Tl(e),l!==null&&l.dehydrated!==null){if(t===null){if(!n)throw Error(b(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(b(317));n[gt]=e}else ka(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;F(e),n=!1}else n=oo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return e.flags&256?(qt(e),e):(qt(e),null)}return qt(e),(e.flags&128)!==0?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==n&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Iu(e,e.updateQueue),F(e),null);case 4:return Jl(),t===null&&Os(e.stateNode.containerInfo),e.flags|=67108864,F(e),null;case 10:return Ye(e.type),F(e),null;case 19:if(ls(e),l=e.memoizedState,l===null)return F(e),null;if(n=(e.flags&128)!==0,u=l.rendering,u===null)if(n)Cn(l,!1);else{if(at!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=Bi(t),u!==null){for(e.flags|=128,Cn(l,!1),t=u.updateQueue,e.updateQueue=t,Iu(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)C0(a,t),a=a.sibling;return uu(e,yt.current&1|2),M&&Re(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&Xt()>ki&&(e.flags|=128,n=!0,Cn(l,!1),e.lanes=4194304)}else{if(!n)if(t=Bi(u),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,Iu(e,t),Cn(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!M)return F(e),null}else 2*Xt()-l.renderingStartTime>ki&&a!==536870912&&(e.flags|=128,n=!0,Cn(l,!1),e.lanes=4194304);l.isBackwards?(u.sibling=e.child,e.child=u):(t=l.last,t!==null?t.sibling=u:e.child=u,l.last=u)}if(l.tail!==null){t=l.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Xt(),t.sibling=null,u=yt.current,u=n?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||M?uu(e,u):(a=u,$(St,e),$(yt,a),zt===null&&(zt=e)),M&&Re(e,l.treeForkCount),t}return F(e),null;case 22:case 23:return qt(e),as(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(a&536870912)!==0&&(e.flags&128)===0&&(F(e),e.subtreeFlags&6&&(e.flags|=8192)):F(e),a=e.updateQueue,a!==null&&Iu(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&ht(Za),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ye(ut),F(e),null;case 25:return null;case 30:return e.flags|=33554432,F(e),null}throw Error(b(156,e.tag))}function Mh(t,e){switch($r(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ye(ut),Jl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Oi(e),null;case 31:if(e.memoizedState!==null){if(qt(e),e.alternate===null)throw Error(b(340));ka()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(qt(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(b(340));ka()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ls(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Jl(),null;case 10:return Ye(e.type),null;case 22:case 23:return qt(e),as(),t!==null&&ht(Za),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ye(ut),null;case 25:return null;default:return null}}function Dv(t,e){switch($r(e),e.tag){case 3:Ye(ut),Jl();break;case 26:case 27:case 5:Oi(e);break;case 4:Jl();break;case 31:e.memoizedState!==null&&qt(e);break;case 13:qt(e);break;case 19:ls(e);break;case 10:Ye(e.type);break;case 22:case 23:qt(e),as(),t!==null&&ht(Za);break;case 24:Ye(ut)}}function Eu(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&t)===t){l=void 0;var u=a.create,i=a.inst;l=u(),i.destroy=l}a=a.next}while(a!==n)}}catch(c){Q(e,e.return,c)}}function xa(t,e,a){try{var l=e.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var u=n.next;l=u;do{if((l.tag&t)===t){var i=l.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,n=e;var o=a,r=c;try{r()}catch(f){Q(n,o,f)}}}l=l.next}while(l!==u)}}catch(f){Q(e,e.return,f)}}function Cv(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{G0(e,a)}catch(l){Q(t,t.return,l)}}}function Mv(t,e,a){a.props=Pa(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){Q(t,e,l)}}function pe(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var n=t.stateNode,u=Be(t.memoizedProps,n);(n.ref===null||n.ref.name!==u)&&(n.ref=T1(u)),l=n.ref;break;case 7:if(t.stateNode===null){var i=new Kt(t);wt(t.child,!1,by,i,void 0,void 0),t.stateNode=i}l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(c){Q(t,e,c)}}function vt(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Q(t,e,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Q(t,e,n)}else a.current=null}function Vi(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)N1(t.stateNode,e[a])}function nm(t){for(var e=t.return;e!==null&&(Ss(e)&&N1(t.stateNode,e.stateNode),!bs(e));)e=e.return}function Jn(t){for(var e=t.return;e!==null&&(Ss(e)&&Sy(t.stateNode,e.stateNode),!bs(e));)e=e.return}function bs(t){return t.tag===5||t.tag===3||t.tag===27}function Ss(t){return t&&t.tag===7&&t.stateNode!==null}function rr(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Q(t,t.return,n)}}function go(t,e,a){try{var l=t.stateNode;ey(l,t.type,a,e),l[Yt]=e}catch(n){Q(t,t.return,n)}}function Rv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Da(t.type)||t.tag===4}function po(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Rv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Da(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sr(t,e,a,l){var n=t.tag;if(n===5||n===6)n=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(n),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=be)),Vi(t,l),B=!0;else if(n!==4&&(n===27&&(Vi(t,l),l=null,Da(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(sr(t,e,a,l),t=t.sibling;t!==null;)sr(t,e,a,l),t=t.sibling}function Qi(t,e,a,l){var n=t.tag;if(n===5||n===6)n=t.stateNode,e?a.insertBefore(n,e):a.appendChild(n),Vi(t,l),B=!0;else if(n!==4&&(n===27&&(Vi(t,l),l=null,Da(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Qi(t,e,a,l),t=t.sibling;t!==null;)Qi(t,e,a,l),t=t.sibling}function Uv(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,n=e.attributes;n.length;)e.removeAttributeNode(n[0]);bt(e,l,a),e[gt]=t,e[Yt]=a}catch(u){Q(t,t.return,u)}}var Zi=!1,Lt=null;function um(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Zi=!0)}var he=null;function im(){var t=he;return he=null,t}var Mt=0;function fn(t,e,a,l,n){return Mt=0,wv(t.child,e,a,l,n)}function wv(t,e,a,l,n){for(var u=!1;t!==null;){if(t.tag===5){var i=t.stateNode;if(l!==null){var c=Cr(i);l.push(c),c.view&&(u=!0)}else u||Cr(i).view&&(u=!0);Zi=!0,y1(i,Mt===0?e:e+"_"+Mt,a),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||wv(t.child,e,a,l,n)&&(u=!0));t=t.sibling}return u}function _e(t,e){for(;t!==null;)t.tag===5?b1(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||_e(t.child,e)),t=t.sibling}function pi(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(pi(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(b(544));var a=e.name;e=Qe(e.default,e.share),e!=="none"&&(fn(t,a,e,null,!1)||_e(t.child,!1))}t=t.sibling}}function fr(t,e){if(t.tag===30){var a=t.stateNode,l=t.memoizedProps,n=Be(l,a),u=Qe(l.default,a.paired?l.share:l.enter);u!=="none"?fn(t,n,u,null,!1)?(pi(t),a.paired||e||Pl(t,l.onEnter)):_e(t.child,!1):pi(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)fr(t,e),t=t.sibling;else pi(t)}function dr(t){if(Lt!==null&&Lt.size!==0){var e=Lt;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=e.get(l);if(n!==void 0){var u=Qe(a.default,a.share);if(u!=="none"&&(fn(t,l,u,null,!1)?(u=t.stateNode,n.paired=u,u.paired=n,Pl(t,a.onShare)):_e(t.child,!1)),e.delete(l),e.size===0)break}}}dr(t)}t=t.sibling}}}function mr(t){if(t.tag===30){var e=t.memoizedProps,a=Be(e,t.stateNode),l=Lt!==null?Lt.get(a):void 0,n=Qe(e.default,l!==void 0?e.share:e.exit);n!=="none"&&(fn(t,a,n,null,!1)?l!==void 0?(n=t.stateNode,l.paired=n,n.paired=l,Lt.delete(a),Pl(t,e.onShare)):Pl(t,e.onExit):_e(t.child,!1)),Lt!==null&&dr(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mr(t),t=t.sibling;else Lt!==null&&dr(t)}function Yv(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=Be(e,t.stateNode);e=Qe(e.default,e.update),t.flags&=-5,e!=="none"&&fn(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Yv(t);t=t.sibling}}function vr(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,_e(t.child,!1))}vr(t)}t=t.sibling}}function hi(t){if(t.tag===30)t.stateNode.paired=null,_e(t.child,!1),vr(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hi(t),t=t.sibling;else vr(t)}function Hv(t){for(t=t.child;t!==null;)t.tag===30?_e(t.child,!1):(t.subtreeFlags&33554432)!==0&&Hv(t),t=t.sibling}function Ts(t,e,a,l,n,u,i){for(var c=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(u!==null&&Mt<u.length){var r=u[Mt],f=Cr(o);(r.view||f.view)&&(c=!0);var g;if(g=(t.flags&4)===0)if(f.clip)g=!0;else{g=r.rect;var s=f.rect;g=g.y!==s.y||g.x!==s.x||g.height!==s.height||g.width!==s.width}g&&(t.flags|=4),f.abs?f=!r.abs:(r=r.rect,f=f.rect,f=r.height!==f.height||r.width!==f.width),f&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&y1(o,Mt===0?a:a+"_"+Mt,n),c&&(t.flags&4)!==0||(he===null&&(he=[]),he.push(o,Mt===0?l:l+"_"+Mt,e.memoizedProps)),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i?t.flags|=e.flags&32:Ts(t,e.child,a,l,n,u,i)&&(c=!0));e=e.sibling}return c}function Bv(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,l=t.stateNode,n=Be(a,l),u=Qe(a.default,a.update);if(e){l=l.clones;var i=l===null?null:l.map(cy)}else i=t.memoizedState,t.memoizedState=null;l=t;var c=t.child;Mt=0,n=Ts(l,c,n,n,u,i,!1),(t.flags&4)!==0&&n&&(e||Pl(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&Bv(t,e);t=t.sibling}}var st=!1,G=!1,me=!1,ho=!1,cm=typeof WeakSet=="function"?WeakSet:Set,ft=null,ve=!1,qn=!1,ji=!1,gr=!1;function Rh(t,e,a){if(t=t.containerInfo,Or=un,t=E0(t),kr(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var u=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break t}var c=0,o=-1,r=-1,f=0,g=0,s=t,m=null;e:for(;;){for(var y;s!==l||u!==0&&s.nodeType!==3||(o=c+u),s!==i||n!==0&&s.nodeType!==3||(r=c+n),s.nodeType===3&&(c+=s.nodeValue.length),(y=s.firstChild)!==null;)m=s,s=y;for(;;){if(s===t)break e;if(m===l&&++f===u&&(o=c),m===i&&++g===n&&(r=c),(y=s.nextSibling)!==null)break;s=m,m=s.parentNode}s=y}l=o===-1||r===-1?null:{start:o,end:r}}else l=null}l=l||{start:0,end:0}}else l=null;for(Ar={focusedElem:t,selectionRange:l},un=!1,a=(a&335544064)===a,ft=e,e=a?9270:1024;ft!==null;){if(t=ft,a&&(l=t.deletions,l!==null))for(u=0;u<l.length;u++)a&&mr(l[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&um(t),Pu(a);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&mr(l),Pu(a);continue}else if(l!==null&&l.memoizedState!==null){a&&um(t),Pu(a);continue}}l=t.child,(t.subtreeFlags&e)!==0&&l!==null?(l.return=t,ft=l):(a&&Yv(t),Pu(a))}}Lt=null}function Pu(t){for(;ft!==null;){var e=ft,a=t,l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var u=e.stateNode;try{var i=Pa(e.type,n);a=u.getSnapshotBeforeUpdate(i,l),u.__reactInternalSnapshotBeforeUpdate=a}catch(c){Q(e,e.return,c)}}break;case 3:if((n&1024)!==0){if(l=e.stateNode.containerInfo,a=l.nodeType,a===9)Mr(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Mr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=Be(l.memoizedProps,l.stateNode),n=e.memoizedProps,n=Qe(n.default,n.update),n!=="none"&&fn(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(b(163))}if(l=e.sibling,l!==null){l.return=e.return,ft=l;break}ft=e.return}}function qv(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ge(t,a),l&4&&Eu(5,a);break;case 1:if(ge(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(i){Q(a,a.return,i)}else{var n=Pa(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(n,e,t.__reactInternalSnapshotBeforeUpdate)}catch(i){Q(a,a.return,i)}}l&64&&Cv(a),l&512&&pe(a,a.return);break;case 3:if(ge(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{G0(t,e)}catch(i){Q(a,a.return,i)}}break;case 27:e===null&&l&4&&Uv(a);case 26:case 5:ge(t,a),e===null&&l&4&&rr(a),l&512&&pe(a,a.return);break;case 12:ge(t,a);break;case 31:ge(t,a),l&4&&Vv(t,a);break;case 13:ge(t,a),l&4&&Qv(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Zh.bind(null,a),zy(t,a))));break;case 22:if(l=a.memoizedState!==null||st,!l){var u=e!==null&&e.memoizedState!==null||G;e=st,n=G,st=l,(G=u)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),ne(t,a,l)):ge(t,a),st=e,G=n}break;case 30:ge(t,a),l&512&&pe(a,a.return);break;case 7:l&512&&pe(a,a.return);default:ge(t,a)}}function pr(t,e){for(t=t.child;t!==null;)Lv(t,e),t=t.sibling}function Lv(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=t.stateNode,u=t.memoizedProps.style,i=u!=null&&u.hasOwnProperty("display")?u.display:null;n.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(o){Q(t,t.return,o)}hr(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,B=!0}catch(o){Q(t,t.return,o)}break;case 18:try{var c=t.stateNode;e?zm(c,!0):zm(t.stateNode,!1)}catch(o){Q(t,t.return,o)}break;case 22:case 23:t.memoizedState===null&&pr(t,e);break;default:pr(t,e)}}function hr(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,l=e;switch(a.tag){case 4:Lv(a,l);break t;case 22:a.memoizedState===null&&hr(a,l);break t;default:hr(a,l)}}t=t.sibling}}function Gv(t){var e=t.alternate;e!==null&&(t.alternate=null,Gv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ec(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var P=null,Dt=!1;function le(t,e,a){for(a=a.child;a!==null;)Xv(t,e,a),a=a.sibling}function Xv(t,e,a){if(Vt&&typeof Vt.onCommitFiberUnmount=="function")try{Vt.onCommitFiberUnmount(gu,a)}catch{}switch(a.tag){case 26:G||vt(a,e),le(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!G&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:G||vt(a,e),Jn(a);var l=P,n=Dt;Da(a.type)&&(P=a.stateNode,Dt=!1),le(t,e,a),A1(a.stateNode,a.type,a.memoizedProps),P=l,Dt=n;break;case 5:G||vt(a,e),Jn(a);case 6:if(a.tag===6&&Jn(a),l=P,n=Dt,P=null,le(t,e,a),P=l,Dt=n,P!==null)if(Dt)try{(P.nodeType===9?P.body:P.nodeName==="HTML"?P.ownerDocument.body:P).removeChild(a.stateNode),B=!0}catch(u){Q(a,e,u)}else try{P.removeChild(a.stateNode),B=!0}catch(u){Q(a,e,u)}break;case 18:P!==null&&(Dt?(t=P,Em(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),cn(t)):Em(P,a.stateNode));break;case 4:l=P,n=Dt,P=a.stateNode.containerInfo,Dt=!0,le(t,e,a),P=l,Dt=n;break;case 0:case 11:case 14:case 15:xa(2,a,e),G||xa(4,a,e),le(t,e,a);break;case 1:G||(vt(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Mv(a,e,l)),le(t,e,a);break;case 21:le(t,e,a);break;case 22:G=(l=G)||a.memoizedState!==null,le(t,e,a),G=l;break;case 30:vt(a,e),le(t,e,a);break;case 7:G||vt(a,e),le(t,e,a);break;default:le(t,e,a)}}function Vv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{cn(t)}catch(a){Q(e,e.return,a)}}}function Qv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{cn(t)}catch(a){Q(e,e.return,a)}}function Uh(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new cm),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new cm),e;default:throw Error(b(435,t.tag))}}function ti(t,e){var a=Uh(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var n=jh.bind(null,t,l);l.then(n,n)}})}function Nt(t,e,a){var l=e.deletions;if(l!==null)for(var n=0;n<l.length;n++){var u=l[n],i=t,c=e,o=c;t:for(;o!==null;){switch(o.tag){case 27:if(Da(o.type)){P=o.stateNode,Dt=!1;break t}break;case 5:P=o.stateNode,Dt=!1;break t;case 3:case 4:P=o.stateNode.containerInfo,Dt=!0;break t}o=o.return}if(P===null)throw Error(b(160));Xv(i,c,u),P=null,Dt=!1,i=u.alternate,i!==null&&(i.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Zv(e,t,a),e=e.sibling}var ue=null;function Zv(t,e,a){var l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var i=l[u];i.ref.impl=i.nextImpl}Nt(e,t,a),xt(t),n&4&&(xa(3,t,t.return),Eu(3,t),xa(5,t,t.return));break;case 1:Nt(e,t,a),xt(t),n&512&&(G||l===null||vt(l,l.return)),n&64&&st&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(u=ue,Nt(e,t,a),xt(t),n&512&&(G||l===null||vt(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=t.memoizedState,l===null)if(a===null)if(t.stateNode===null)if(st)t.stateNode=h1(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,a=t.memoizedProps,n=u.ownerDocument||u;e:switch(e){case"title":l=n.getElementsByTagName("title")[0],(!l||l[yu]||l[gt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(e),n.head.insertBefore(l,n.querySelector("head > title"))),bt(l,e,a),l[gt]=t,dt(l),e=l;break t;case"link":if(u=Mm("link","href",n).get(e+(a.href||""))){for(i=0;i<u.length;i++)if(l=u[i],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(i,1);break e}}l=n.createElement(e),bt(l,e,a),n.head.appendChild(l);break;case"meta":if(u=Mm("meta","content",n).get(e+(a.content||""))){for(i=0;i<u.length;i++)if(l=u[i],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(i,1);break e}}l=n.createElement(e),bt(l,e,a),n.head.appendChild(l);break;default:throw Error(b(468,e))}l[gt]=t,dt(l),e=l}t.stateNode=e}else st||wr(u,t.type,t.stateNode);else t.stateNode=Cm(u,a,t.memoizedProps);else n!==a?(n===null?(e=l.stateNode,e===null||G||e.parentNode.removeChild(e)):n.count--,a===null?st||wr(u,t.type,t.stateNode):Cm(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&go(t,t.memoizedProps,l.memoizedProps);break;case 27:Nt(e,t,a),xt(t),n&512&&(G||l===null||vt(l,l.return)),l!==null&&n&4&&go(t,t.memoizedProps,l.memoizedProps);break;case 5:if(u=me,me=!1,Nt(e,t,a),me=u,xt(t),n&512&&(G||l===null||vt(l,l.return)),t.flags&32){e=t.stateNode;try{Wl(e,""),B=!0}catch(f){Q(t,t.return,f)}}n&4&&t.stateNode!=null&&(e=t.memoizedProps,go(t,e,l!==null?l.memoizedProps:e)),n&1024&&(ho=!0);break;case 6:if(Nt(e,t,a),xt(t),n&4){if(t.stateNode===null)throw Error(b(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,B=!0}catch(f){Q(t,t.return,f)}}break;case 3:if(B=!1,Ti=null,u=ue,ue=su(e.containerInfo),Nt(e,t,a),ue=u,xt(t),n&4&&l!==null&&l.memoizedState.isDehydrated)try{cn(e.containerInfo)}catch(f){Q(t,t.return,f)}ho&&(ho=!1,jv(t)),B=!1;break;case 4:n=me,me=st,l=md(),u=ue,ue=su(t.stateNode.containerInfo),Nt(e,t,a),xt(t),ue=u,B&&qn&&(ji=!0),B=l,me=n;break;case 12:Nt(e,t,a),xt(t);break;case 31:Nt(e,t,a),xt(t),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ti(t,e)));break;case 13:Nt(e,t,a),xt(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(vc=Xt()),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ti(t,e)));break;case 22:u=t.memoizedState!==null,i=l!==null&&l.memoizedState!==null;var c=st,o=G,r=me;st=c||u,me=r||u,G=o||i,Nt(e,t,a),G=o,me=r,st=c,xt(t),n&8192&&(e=t.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||l===null||i||st||G||(e=i||G,a=st,l=G,st=u||st,G=e,la(t,2),st=a,G=l),!u&&me||pr(t,u)),n&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,ti(t,a))));break;case 19:Nt(e,t,a),xt(t),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ti(t,e)));break;case 30:n&512&&(G||l===null||vt(l,l.return)),n=md(),u=qn,i=(a&335544064)===a,c=t.memoizedProps,qn=i&&Qe(c.default,c.update)!=="none",Nt(e,t,a),xt(t),i&&l!==null&&B&&(t.flags|=4),qn=u,B=n;break;case 21:break;case 7:n&512&&(G||l===null||vt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:Nt(e,t,a),xt(t)}}function xt(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(Rv(l)){a=l;break}l=l.return}l=null;for(var n=t.return;n!==null;){if(Ss(n)){var u=n.stateNode;l===null?l=[u]:l.push(u)}if(bs(n))break;n=n.return}var i=l;if(a==null)throw Error(b(160));switch(a.tag){case 27:var c=a.stateNode,o=po(t);Qi(t,o,c,i);break;case 5:var r=a.stateNode;a.flags&32&&(Wl(r,""),a.flags&=-33);var f=po(t);Qi(t,f,r,i);break;case 3:case 4:var g=a.stateNode.containerInfo,s=po(t);sr(t,s,g,i);break;default:throw Error(b(161))}}catch(m){Q(t,t.return,m)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function jv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;jv(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,un=!0,e.reset(),un=!1),t=t.sibling}}function El(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Kv(e,t),e=e.sibling;else Bv(e,!1)}function Kv(t,e){var a=t.alternate;if(a===null)fr(t,!1);else switch(t.tag){case 3:if(gr=ve=!1,im(),El(e,t),!ve&&!ji){if(t=he,t!==null)for(var l=0;l<t.length;l+=3){a=t[l];var n=t[l+1];b1(a,t[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),gr=!0}he=null;break;case 5:El(e,t);break;case 4:l=ve,ve=!1,El(e,t),ve&&(ji=!0),ve=l;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?fr(t,!1):El(e,t));break;case 30:l=ve,n=im(),ve=!1,El(e,t),ve&&(t.flags|=4);var u=t.memoizedProps,i=t.stateNode;e=Be(u,i),i=Be(a.memoizedProps,i);var c=Qe(u.default,u.update);c==="none"?e=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Mt=0,e=Ts(t,a,e,i,c,u,!0),Mt!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Pl(t,t.memoizedProps.onUpdate),he=n):n!==null&&(n.push.apply(n,he),he=n),ve=(t.flags&32)!==0?!0:l;break;default:El(e,t)}}function ge(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)qv(t,e.alternate,e),e=e.sibling}function la(t,e){for(t=t.child;t!==null;){var a=t,l=e;switch(a.tag){case 0:case 11:case 14:case 15:xa(4,a,a.return),la(a,l);break;case 1:vt(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Mv(a,a.return,n),la(a,l);break;case 27:(l&2)!==0&&A1(a.stateNode,a.type,a.memoizedProps);case 5:vt(a,a.return),a.tag!==5&&a.tag!==27||Jn(a),la(a,l);break;case 6:Jn(a);break;case 26:vt(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||G||n.parentNode.removeChild(n),la(a,l);break;case 22:a.memoizedState===null&&la(a,l);break;case 30:vt(a,a.return),la(a,l);break;case 7:vt(a,a.return);default:la(a,l)}t=t.sibling}}function ne(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var l=e.alternate,n=t,u=e,i=u.flags,c=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:ne(n,u,a),Eu(4,u);break;case 1:if(ne(n,u,a),l=u,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(f){Q(l,l.return,f)}if(l=u,n=l.updateQueue,n!==null){var o=l.stateNode;try{var r=n.shared.hiddenCallbacks;if(r!==null)for(n.shared.hiddenCallbacks=null,n=0;n<r.length;n++)L0(r[n],o)}catch(f){Q(l,l.return,f)}}c&&i&64&&Cv(u),pe(u,u.return);break;case 27:(a&2)!==0&&Uv(u);case 5:u.tag!==5&&u.tag!==27||nm(u),ne(n,u,a),c&&l===null&&i&4&&rr(u),pe(u,u.return);break;case 6:nm(u);break;case 26:o=u.stateNode,u.memoizedState!==null||o===null||st||wr(su(o.ownerDocument),u.type,o),ne(n,u,a),c&&l===null&&i&4&&rr(u),pe(u,u.return);break;case 12:ne(n,u,a);break;case 31:ne(n,u,a),c&&i&4&&Vv(n,u);break;case 13:ne(n,u,a),c&&i&4&&Qv(n,u);break;case 22:u.memoizedState===null&&ne(n,u,a),pe(u,u.return);break;case 30:ne(n,u,a),pe(u,u.return);break;case 7:pe(u,u.return);default:ne(n,u,a)}e=e.sibling}}function Es(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Su(a))}function zs(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Su(t))}function Jt(t,e,a,l){var n=(a&335544064)===a;if(e.subtreeFlags&(n?10262:10256))for(e=e.child;e!==null;)kv(t,e,a,l),e=e.sibling;else n&&Hv(e)}function kv(t,e,a,l){var n=(a&335544064)===a;n&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&hi(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:Jt(t,e,a,l),u&2048&&Eu(9,e);break;case 1:Jt(t,e,a,l);break;case 3:Jt(t,e,a,l),n&&gr&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&Su(u)));break;case 12:if(u&2048){Jt(t,e,a,l),u=e.stateNode;try{var i=e.memoizedProps,c=i.id,o=i.onPostCommit;typeof o=="function"&&o(c,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(r){Q(e,e.return,r)}}else Jt(t,e,a,l);break;case 31:Jt(t,e,a,l);break;case 13:Jt(t,e,a,l);break;case 23:break;case 22:i=e.stateNode,c=e.alternate,e.memoizedState!==null?(n&&c!==null&&c.memoizedState===null&&hi(c),i._visibility&2?Jt(t,e,a,l):Fn(t,e)):(n&&c!==null&&c.memoizedState!==null&&hi(e),i._visibility&2?Jt(t,e,a,l):(i._visibility|=2,_l(t,e,a,l,(e.subtreeFlags&10256)!==0||!1))),u&2048&&Es(c,e);break;case 24:Jt(t,e,a,l),u&2048&&zs(e.alternate,e);break;case 30:n&&(u=e.alternate,u!==null&&(_e(u.child,!0),_e(e.child,!0))),Jt(t,e,a,l);break;default:Jt(t,e,a,l)}}function _l(t,e,a,l,n){for(n=n&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,i=e,c=a,o=l,r=i.flags;switch(i.tag){case 0:case 11:case 15:_l(u,i,c,o,n),Eu(8,i);break;case 23:break;case 22:var f=i.stateNode;i.memoizedState!==null?f._visibility&2?_l(u,i,c,o,n):Fn(u,i):(f._visibility|=2,_l(u,i,c,o,n)),n&&r&2048&&Es(i.alternate,i);break;case 24:_l(u,i,c,o,n),n&&r&2048&&zs(i.alternate,i);break;default:_l(u,i,c,o,n)}e=e.sibling}}function Fn(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,n=l.flags;switch(l.tag){case 22:Fn(a,l),n&2048&&Es(l.alternate,l);break;case 24:Fn(a,l),n&2048&&zs(l.alternate,l);break;default:Fn(a,l)}e=e.sibling}}var La=8192;function Ha(t,e,a){if(t.subtreeFlags&La)for(t=t.child;t!==null;)Jv(t,e,a),t=t.sibling}function Jv(t,e,a){switch(t.tag){case 26:Ha(t,e,a),t.flags&La&&(t.memoizedState!==null?By(a,ue,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Um(a,t)));break;case 5:Ha(t,e,a),t.flags&La&&(t=t.stateNode,(e&335544128)===e&&Um(a,t));break;case 3:case 4:var l=ue;ue=su(t.stateNode.containerInfo),Ha(t,e,a),ue=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=La,La=16777216,Ha(t,e,a),La=l):Ha(t,e,a));break;case 30:if((t.flags&La)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var n=t.stateNode;n.paired=null,Lt===null&&(Lt=new Map),Lt.set(l,n)}Ha(t,e,a);break;default:Ha(t,e,a)}}function Fv(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Mn(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ft=l,$v(l,t)}Fv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Wv(t),t=t.sibling}function Wv(t){switch(t.tag){case 0:case 11:case 15:Mn(t),t.flags&2048&&xa(9,t,t.return);break;case 3:Mn(t);break;case 12:Mn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,yi(t)):Mn(t);break;default:Mn(t)}}function yi(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ft=l,$v(l,t)}Fv(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:xa(8,e,e.return),yi(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,yi(e));break;default:yi(e)}t=t.sibling}}function $v(t,e){for(;ft!==null;){var a=ft;switch(a.tag){case 0:case 11:case 15:xa(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Su(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,ft=l;else t:for(a=t;ft!==null;){l=ft;var n=l.sibling,u=l.return;if(Gv(l),l===a){ft=null;break t}if(n!==null){n.return=u,ft=n;break t}ft=u}}}var wh={getCacheForType:function(t){var e=pt(ut),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return pt(ut).controller.signal}},Yh=typeof WeakMap=="function"?WeakMap:Map,q=0,j=null,U=null,Y=0,X=0,Ht=null,sa=!1,dn=!1,_s=!1,Xe=0,at=0,Oa=0,Ka=0,Ki=0,Gt=0,Il=0,Wn=null,Ct=null,yr=!1,vc=0,Iv=0,ki=1/0,Ji=null,ba=null,tt=0,ce=null,tl=null,ze=0,br=0,Sr=null,Pv=null,jl=null,Kl=null,kl=null,$n=0,bi=null;function Zt(){return(q&2)!==0&&Y!==0?Y&-Y:O.T!==null?xs():l0()}function t1(){if(Gt===0)if((Y&536870912)===0||M){var t=Xu;Xu<<=1,(Xu&3932160)===0&&(Xu=262144),Gt=t}else Gt=536870912;return t=St.current,t!==null&&(t.flags|=32),Gt}function Pl(t,e){if(e!=null){var a=t.stateNode,l=a.ref;l===null&&(l=a.ref=T1(Be(t.memoizedProps,a))),Kl===null&&(Kl=[]),Kl.push(e.bind(null,l))}}function Ut(t,e,a){(t===j&&(X===2||X===9)||t.cancelPendingCommit!==null)&&(tn(t,0),fa(t,Y,Gt,!1)),hu(t,a),((q&2)===0||t!==j)&&(t===j&&((q&2)===0&&(Ka|=a),at===4&&fa(t,Y,Gt,!1)),xe(t))}function e1(t,e,a){if((q&6)!==0)throw Error(b(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||pu(t,e),n=l?qh(t,e):yo(t,e,!0),u=l;do{if(n===0){dn&&!l&&fa(t,e,0,!1);break}else{if(a=t.current.alternate,u&&!Hh(a)){n=yo(t,e,!1),u=!1;continue}if(n===2){if(u=e,t.errorRecoveryDisabledLanes&u)var i=0;else i=t.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){e=i;t:{var c=t;n=Wn;var o=c.current.memoizedState.isDehydrated;if(o&&(tn(c,i).flags|=256),i=yo(c,i,!1),i!==2&&i!==6){if(_s&&!o){c.errorRecoveryDisabledLanes|=u,Ka|=u,n=4;break t}u=Ct,Ct=n,u!==null&&(Ct===null?Ct=u:Ct.push.apply(Ct,u))}n=i}if(u=!1,n!==2)continue}}if(n===1){tn(t,0),fa(t,e,0,!0);break}t:{switch(l=t,u=n,u){case 0:case 1:throw Error(b(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:fa(l,e,Gt,!sa);break t;case 2:Ct=null;break;case 3:case 5:break;default:throw Error(b(329))}if((e&62914560)===e&&(n=vc+300-Xt(),10<n)){if(fa(l,e,Gt,!sa),tc(l,0,!0)!==0)break t;ze=e,l.timeoutHandle=As(om.bind(null,l,a,Ct,Ji,yr,e,Gt,Ka,Il,sa,u,"Throttled",-0,0),n);break t}om(l,a,Ct,Ji,yr,e,Gt,Ka,Il,sa,u,null,-0,0)}}break}while(!0);xe(t)}function om(t,e,a,l,n,u,i,c,o,r,f,g,s,m){t.timeoutHandle=-1;var y=e.subtreeFlags,S=(u&335544064)===u;if(g=null,(S||y&8192||(y&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:be},Lt=null,Jv(e,u,g),S&&(y=g,S=t.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(y.count++,y.waitingForViewTransition=!0,y=fu.bind(y),S.finished.then(y,y))),y=(u&62914560)===u?vc-Xt():(u&4194048)===u?Iv-Xt():0,y=qy(g,y),y!==null)){ze=u,t.cancelPendingCommit=y(sm.bind(null,t,e,u,a,l,n,i,c,o,r,f,g,null,s,m)),fa(t,u,i,!r);return}sm(t,e,u,a,l,n,i,c,o,r,f,g)}function Hh(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],u=n.getSnapshot;n=n.value;try{if(!jt(u(),n))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function fa(t,e,a,l){e=Im(t,e),e&=~Ki,e&=~Ka,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var n=e;0<n;){var u=31-Qt(n),i=1<<u;l[u]=-1,n&=~i}a!==0&&t0(t,a,e)}function gc(){return(q&6)===0?(zu(0,!1),!1):!0}function Ns(){if(U!==null){if(X===0)var t=U.return;else t=U,Ue=ul=null,os(t),Vl=null,nu=0,t=U;for(;t!==null;)Dv(t.alternate,t),t=t.return;U=null}}function tn(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ny(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ze=0,Ns(),j=t,U=a=we(t.current,null),Y=e,X=0,Ht=null,sa=!1,dn=pu(t,e),_s=!1,Il=Gt=Ki=Ka=Oa=at=0,Ct=Wn=null,yr=!1,Xe=Im(t,e),uc(),a}function a1(t,e){C=null,O.H=Gi,e===sn||e===oc?(e=Yd(),X=3):e===ts?(e=Yd(),X=4):X=e===ps?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ht=e,U===null&&(at=1,Xi(t,Pt(e,t.current)))}function l1(){var t=St.current;return t===null?!0:(Y&4194048)===Y?zt===null:(Y&62914560)===Y||(Y&536870912)!==0?t===zt:!1}function n1(){var t=O.H;return O.H=Gi,t===null?Gi:t}function u1(){var t=O.A;return O.A=wh,t}function Fi(){at=4,sa||(Y&4194048)!==Y&&St.current!==null||(dn=!0),(Oa&134217727)===0&&(Ka&134217727)===0||j===null||fa(j,Y,Gt,!1)}function yo(t,e,a){var l=q;q|=2;var n=n1(),u=u1();(j!==t||Y!==e)&&(Ji=null,tn(t,e)),e=!1;var i=at;t:do try{if(X!==0&&U!==null){var c=U,o=Ht;switch(X){case 8:Ns(),i=6;break t;case 3:case 2:case 9:case 6:St.current===null&&(e=!0);var r=X;if(X=0,Ht=null,Bl(t,c,o,r),a&&dn){i=0;break t}break;default:r=X,X=0,Ht=null,Bl(t,c,o,r)}}Bh(),i=at;break}catch(f){a1(t,f)}while(!0);return e&&t.shellSuspendCounter++,Ue=ul=null,q=l,O.H=n,O.A=u,U===null&&(j=null,Y=0,uc()),i}function Bh(){for(;U!==null;)i1(U)}function qh(t,e){var a=q;q|=2;var l=n1(),n=u1();j!==t||Y!==e?(Ji=null,ki=Xt()+500,tn(t,e)):dn=pu(t,e);t:do try{if(X!==0&&U!==null){e=U;var u=Ht;e:switch(X){case 1:X=0,Ht=null,Bl(t,e,u,1);break;case 2:case 9:if(wd(u)){X=0,Ht=null,rm(e);break}e=function(){X!==2&&X!==9||j!==t||(X=7),xe(t)},u.then(e,e);break t;case 3:X=7;break t;case 4:X=5;break t;case 7:wd(u)?(X=0,Ht=null,rm(e)):(X=0,Ht=null,Bl(t,e,u,7));break;case 5:var i=null;switch(U.tag){case 26:i=U.memoizedState;case 5:case 27:var c=U;if(i?M1(i):c.stateNode.complete){X=0,Ht=null;var o=c.sibling;if(o!==null)U=o;else{var r=c.return;r!==null?(U=r,pc(r)):U=null}break e}}X=0,Ht=null,Bl(t,e,u,5);break;case 6:X=0,Ht=null,Bl(t,e,u,6);break;case 8:Ns(),at=6;break t;default:throw Error(b(462))}}Lh();break}catch(f){a1(t,f)}while(!0);return Ue=ul=null,O.H=l,O.A=n,q=a,U!==null?0:(j=null,Y=0,uc(),at)}function Lh(){for(;U!==null&&!ap();)i1(U)}function i1(t){var e=Av(t.alternate,t,Xe);t.memoizedProps=t.pendingProps,e===null?pc(t):U=e}function rm(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=$d(a,e,e.pendingProps,e.type,void 0,Y);break;case 11:e=$d(a,e,e.pendingProps,e.type.render,e.ref,Y);break;case 5:os(e);var l=e;l===mt&&(M?(Ui(l),l.tag===5&&l.stateNode!=null&&(W=l.stateNode)):(Ui(l),M=!0));default:Dv(a,e),e=U=C0(e,Xe),e=Av(a,e,Xe)}t.memoizedProps=t.pendingProps,e===null?pc(t):U=e}function Bl(t,e,a,l){Ue=ul=null,os(e),Vl=null,nu=0;var n=e.return;try{if(xh(t,n,e,a,Y)){at=1,Xi(t,Pt(a,t.current)),U=null;return}}catch(u){if(n!==null)throw U=n,u;at=1,Xi(t,Pt(a,t.current)),U=null;return}e.flags&32768?(M||l===1?t=!0:dn||(Y&536870912)!==0?t=!1:(sa=t=!0,(l===2||l===9||l===3||l===6)&&(l=St.current,l!==null&&l.tag===13&&(l.flags|=16384))),c1(e,t)):pc(e)}function pc(t){var e=t;do{if((e.flags&32768)!==0){c1(e,sa);return}t=e.return;var a=Ch(e.alternate,e,Xe);if(a!==null){U=a;return}if(e=e.sibling,e!==null){U=e;return}U=e=t}while(e!==null);at===0&&(at=5)}function c1(t,e){do{var a=Mh(t.alternate,t);if(a!==null){a.flags&=32767,U=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){U=t;return}U=t=a}while(t!==null);at=6,U=null}function sm(t,e,a,l,n,u,i,c,o,r,f,g){t.cancelPendingCommit=null;do hc();while(tt!==0);if((q&6)!==0)throw Error(b(327));if(e!==null){if(e===t.current)throw Error(b(177));t===j&&(U=j=null,Y=0),tl=e,ce=t,ze=a,Sr=n,Pv=l,Gh(t,e,a,i,c,o,g)}}function Gh(t,e,a,l,n,u,i){var c=e.lanes|e.childLanes;if(br=c,c|=Jr,dp(t,a,c,l,n,u),Kl=null,(a&335544064)===a?(kl=vh(t),l=10262):(kl=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,Kh(Ai,function(){return _r(),null})):(t.callbackNode=null,t.callbackPriority=0),Zi=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=O.T,O.T=null,n=L.p,L.p=2,u=q,q|=4;try{Rh(t,e,a)}finally{q=u,L.p=n,O.T=l}}tt=1,Zi?jl=sy(i,t.containerInfo,kl,Tr,Er,Vh,zr,_r,Xh,null,null):(Tr(),Er(),zr())}function Xh(t){if(tt!==0){var e=ce.onRecoverableError;e(t,{componentStack:null})}}function Vh(){tt===3&&(tt=0,Kv(tl,ce),tt=4)}function Tr(){if(tt===1){tt=0;var t=ce,e=tl,a=ze,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=O.T,O.T=null;var n=L.p;L.p=2;var u=q;q|=4;try{qn=ji=!1,Zv(e,t,a),a=Ar;var i=E0(t.containerInfo),c=a.focusedElem,o=a.selectionRange;if(i!==c&&c&&c.ownerDocument&&T0(c.ownerDocument.documentElement,c)){if(o!==null&&kr(c)){var r=o.start,f=o.end;if(f===void 0&&(f=r),"selectionStart"in c)c.selectionStart=r,c.selectionEnd=Math.min(f,c.value.length);else{var g=c.ownerDocument||document,s=g&&g.defaultView||window;if(s.getSelection){var m=s.getSelection(),y=c.textContent.length,S=Math.min(o.start,y),_=o.end===void 0?S:Math.min(o.end,y);!m.extend&&S>_&&(i=_,_=S,S=i);var v=xd(c,S),d=xd(c,_);if(v&&d&&(m.rangeCount!==1||m.anchorNode!==v.node||m.anchorOffset!==v.offset||m.focusNode!==d.node||m.focusOffset!==d.offset)){var p=g.createRange();p.setStart(v.node,v.offset),m.removeAllRanges(),S>_?(m.addRange(p),m.extend(d.node,d.offset)):(p.setEnd(d.node,d.offset),m.addRange(p))}}}}for(g=[],m=c;m=m.parentNode;)m.nodeType===1&&g.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<g.length;c++){var h=g[c];h.element.scrollLeft=h.left,h.element.scrollTop=h.top}}un=!!Or,Ar=Or=null}finally{q=u,L.p=n,O.T=l}}t.current=e,tt=2}}function Er(){if(tt===2){tt=0;var t=ce,e=tl,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var l=L.p;L.p=2;var n=q;q|=4;try{qv(t,e.alternate,e)}finally{q=n,L.p=l,O.T=a}}tt=3}}function zr(){if(tt===4||tt===3){tt=0;var t=jl;jl=null,lp();var e=ce,a=tl,l=ze,n=Pv,u=(l&335544064)===l?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?tt=5:(tt=0,tl=ce=null,o1(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(ba=null),Xr(l),a=a.stateNode,Vt&&typeof Vt.onCommitFiberRoot=="function")try{Vt.onCommitFiberRoot(gu,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=O.T,u=L.p,L.p=2,O.T=null;try{for(var i=e.onRecoverableError,c=0;c<n.length;c++){var o=n[c];i(o.value,{componentStack:o.stack})}}finally{O.T=a,L.p=u}}if(n=Kl,i=kl,kl=null,n!==null&&(Kl=null,i===null&&(i=[]),t!==null))for(o=0;o<n.length;o++)a=(0,n[o])(i),a!==void 0&&t.finished.finally(a);(ze&3)!==0&&hc(),xe(e),u=e.pendingLanes,(l&261930)!==0&&(u&42)!==0?e===bi?$n++:($n=0,bi=e):($n=0,bi=null),zu(0,!1)}}function o1(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Su(e)))}function hc(){return jl!==null&&(jl.skipTransition(),jl=null),Tr(),Er(),zr(),_r()}function _r(){if(tt!==5)return!1;var t=ce,e=br;br=0;var a=Xr(ze),l=O.T,n=L.p;try{L.p=32>a?32:a,O.T=null,a=Sr,Sr=null;var u=ce,i=ze;if(tt=0,tl=ce=null,ze=0,(q&6)!==0)throw Error(b(331));var c=q;if(q|=4,Wv(u.current),kv(u,u.current,i,a),q=c,zu(0,!1),Vt&&typeof Vt.onPostCommitFiberRoot=="function")try{Vt.onPostCommitFiberRoot(gu,u)}catch{}return!0}finally{L.p=n,O.T=l,o1(t,e)}}function fm(t,e,a){e=Pt(a,e),e=lr(t.stateNode,e,2),t=pa(t,e,2),t!==null&&(hu(t,2),xe(t))}function Q(t,e,a){if(t.tag===3)fm(t,t,a);else for(;e!==null;){if(e.tag===3){fm(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ba===null||!ba.has(l))){t=Pt(a,t),a=zv(2),l=pa(e,a,2),l!==null&&(_v(a,l,e,t),hu(l,2),xe(l));break}}e=e.return}}function bo(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new Yh;var n=new Set;l.set(e,n)}else n=l.get(e),n===void 0&&(n=new Set,l.set(e,n));n.has(a)||(_s=!0,n.add(a),t=Qh.bind(null,t,e,a),e.then(t,t))}function Qh(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,j===t&&(Y&a)===a&&((at===4||at===3&&(Y&62914560)===Y&&300>Xt()-vc)&&(q&2)===0?tn(t,0):Ki|=a,Il===Y&&(Il=0)),xe(t)}function r1(t,e){e===0&&(e=Pm()),t=nl(t,e),t!==null&&(hu(t,e),xe(t))}function Zh(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),r1(t,a)}function jh(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,n=t.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(b(314))}l!==null&&l.delete(e),r1(t,a)}function Kh(t,e){return Lr(t,e)}var en=null,Nl=null,Nr=!1,Wi=!1,So=!1,da=0;function xe(t){t!==Nl&&t.next===null&&(Nl===null?en=Nl=t:Nl=Nl.next=t),Wi=!0,Nr||(Nr=!0,Jh())}function zu(t,e){if(!So&&Wi){So=!0;do for(var a=!1,l=en;l!==null;){if(!e)if(t!==0){var n=l.pendingLanes;if(n===0)var u=0;else{var i=l.suspendedLanes,c=l.pingedLanes;u=(1<<31-Qt(42|t)+1)-1,u&=n&~(i&~c),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,dm(l,u))}else u=Y,u=tc(l,l===j?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||pu(l,u)||(a=!0,dm(l,u));l=l.next}while(a);So=!1}}function kh(){s1()}function s1(){Wi=Nr=!1;var t=0;da!==0&&ly()&&(t=da);for(var e=Xt(),a=null,l=en;l!==null;){var n=l.next,u=f1(l,e);u===0?(l.next=null,a===null?en=n:a.next=n,n===null&&(Nl=a)):(a=l,(t!==0||(u&3)!==0)&&(Wi=!0)),l=n}tt!==0&&tt!==5||zu(t,!1),da!==0&&(da=0)}function f1(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,n=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var i=31-Qt(u),c=1<<i,o=n[i];o===-1?((c&a)===0||(c&l)!==0)&&(n[i]=fp(c,e)):o<=e&&(t.expiredLanes|=c),u&=~c}if(e=j,a=Y,a=tc(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(X===2||X===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&$c(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||pu(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&$c(l),Xr(a)){case 2:case 8:a=Wm;break;case 32:a=Ai;break;case 268435456:a=$m;break;default:a=Ai}return l=d1.bind(null,t),a=Lr(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&$c(l),t.callbackPriority=2,t.callbackNode=null,2}function d1(t,e){if(tt!==0&&tt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(hc()&&t.callbackNode!==a)return null;var l=Y;return l=tc(t,t===j?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(e1(t,l,e),f1(t,Xt()),t.callbackNode!=null&&t.callbackNode===a?d1.bind(null,t):null)}function dm(t,e){if(hc())return null;e1(t,e,!0)}function Jh(){uy(function(){(q&6)!==0?Lr(Fm,kh):s1()})}function xs(){if(da===0){var t=Wa;t===0&&(t=Gu,Gu<<=1,(Gu&261888)===0&&(Gu=256)),da=t}return da}function mm(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ci(t)}function Fh(t,e,a,l,n){if(e==="submit"&&a&&a.stateNode===n){var u=mm((n[Yt]||null).action),i=l.submitter;i&&(e=(e=i[Yt]||null)?mm(e.formAction):i.getAttribute("formAction"),e!==null&&(u=e,i=null));var c=new ac("action","action",null,l,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(da!==0){var o=new FormData(n,i);er(a,{pending:!0,data:o,method:n.method,action:u},null,o)}}else typeof u=="function"&&(c.preventDefault(),o=new FormData(n,i),er(a,{pending:!0,data:o,method:n.method,action:u},u,o))},currentTarget:n}]})}}for(ei=0;ei<Zo.length;ei++)ai=Zo[ei],vm=ai.toLowerCase(),gm=ai[0].toUpperCase()+ai.slice(1),oe(vm,"on"+gm);var ai,vm,gm,ei;oe(_0,"onAnimationEnd");oe(N0,"onAnimationIteration");oe(x0,"onAnimationStart");oe("dblclick","onDoubleClick");oe("focusin","onFocus");oe("focusout","onBlur");oe(ih,"onTransitionRun");oe(ch,"onTransitionStart");oe(oh,"onTransitionCancel");oe(O0,"onTransitionEnd");Fl("onMouseEnter",["mouseout","mouseover"]);Fl("onMouseLeave",["mouseout","mouseover"]);Fl("onPointerEnter",["pointerout","pointerover"]);Fl("onPointerLeave",["pointerout","pointerover"]);al("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));al("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));al("onBeforeInput",["compositionend","keypress","textInput","paste"]);al("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));al("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));al("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cu));function m1(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],n=l.event;l=l.listeners;t:{var u=void 0;if(e)for(var i=l.length-1;0<=i;i--){var c=l[i],o=c.instance,r=c.currentTarget;if(c=c.listener,o!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=r;try{u(n)}catch(f){Ci(f)}n.currentTarget=null,u=o}else for(i=0;i<l.length;i++){if(c=l[i],o=c.instance,r=c.currentTarget,c=c.listener,o!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=r;try{u(n)}catch(f){Ci(f)}n.currentTarget=null,u=o}}}}function R(t,e){var a=e[rd];a===void 0&&(a=e[rd]=new Set);var l=t+"__bubble";a.has(l)||(v1(e,t,2,!1),a.add(l))}function To(t,e,a){var l=0;e&&(l|=4),v1(a,t,l,e)}var li="_reactListening"+Math.random().toString(36).slice(2);function Os(t){if(!t[li]){t[li]=!0,u0.forEach(function(a){a!=="selectionchange"&&(Wh.has(a)||To(a,!1,t),To(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[li]||(e[li]=!0,To("selectionchange",!1,e))}}function v1(t,e,a,l){switch(q1(e)){case 2:var n=Vy;break;case 8:n=Qy;break;default:n=ws}a=n.bind(null,e,a,t),n=void 0,!Go||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(n=!0),l?n!==void 0?t.addEventListener(e,a,{capture:!0,passive:n}):t.addEventListener(e,a,!0):n!==void 0?t.addEventListener(e,a,{passive:n}):t.addEventListener(e,a,!1)}function Eo(t,e,a,l,n){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var i=l.tag;if(i===3||i===4){var c=l.stateNode.containerInfo;if(c===n)break;if(i===4)for(i=l.return;i!==null;){var o=i.tag;if((o===3||o===4)&&i.stateNode.containerInfo===n)return;i=i.return}for(;c!==null;){if(i=Ga(c),i===null)return;if(o=i.tag,o===5||o===6||o===26||o===27){l=u=i;continue t}c=c.parentNode}}l=l.return}m0(function(){var r=u,f=Qr(a),g=[];t:{var s=A0.get(t);if(s!==void 0){var m=ac,y=t;switch(t){case"keypress":if(ri(a)===0)break t;case"keydown":case"keyup":m=Hp;break;case"focusin":y="focus",m=lo;break;case"focusout":y="blur",m=lo;break;case"beforeblur":case"afterblur":m=lo;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=hd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=_p;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Xp;break;case _0:case N0:case x0:m=Op;break;case O0:m=Qp;break;case"scroll":case"scrollend":m=Ep;break;case"wheel":m=jp;break;case"copy":case"cut":case"paste":m=Dp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=bd;break;case"submit":m=Lp;break;case"toggle":case"beforetoggle":m=kp}var S=(e&4)!==0,_=!S&&(t==="scroll"||t==="scrollend"),v=S?s!==null?s+"Capture":null:s;S=[];for(var d=r,p;d!==null;){var h=d;if(p=h.stateNode,h=h.tag,h!==5&&h!==26&&h!==27||p===null||v===null||(h=Pn(d,v),h!=null&&S.push(ou(d,h,p))),_)break;d=d.return}0<S.length&&(s=new m(s,y,null,a,f),g.push({event:s,listeners:S}))}}if((e&7)===0){t:{if(m=t==="mouseover"||t==="pointerover",s=t==="mouseout"||t==="pointerout",m&&a!==Lo&&(y=a.relatedTarget||a.fromElement)&&(Ga(y)||y[on]))break t;(s||m)&&(y=f.window===f?f:(m=f.ownerDocument)?m.defaultView||m.parentWindow:window,s?(m=a.relatedTarget||a.toElement,s=r,m=m?Ga(m):null,m!==null&&(_=vu(m),S=m.tag,m!==_||S!==5&&S!==27&&S!==6)&&(m=null)):(s=null,m=r),s!==m&&(S=hd,h="onMouseLeave",v="onMouseEnter",d="mouse",(t==="pointerout"||t==="pointerover")&&(S=bd,h="onPointerLeave",v="onPointerEnter",d="pointer"),_=s==null?y:Hn(s),p=m==null?y:Hn(m),y=new S(h,d+"leave",s,a,f),y.target=_,y.relatedTarget=p,h=null,Ga(f)===r&&(S=new S(v,d+"enter",m,a,f),S.target=p,S.relatedTarget=_,h=S),_=h,S=s&&m?Oo(s,m,$h):null,s!==null&&pm(g,y,s,S,!1),m!==null&&_!==null&&pm(g,_,m,S,!0)))}t:{if(s=r?Hn(r):window,m=s.nodeName&&s.nodeName.toLowerCase(),m==="select"||m==="input"&&s.type==="file")var E=zd;else if(Ed(s))if(b0)E=lh;else{E=eh;var D=th}else m=s.nodeName,!m||m.toLowerCase()!=="input"||s.type!=="checkbox"&&s.type!=="radio"?r&&Vr(r.elementType)&&(E=zd):E=ah;if(E&&(E=E(t,r))){y0(g,E,a,f);break t}D&&D(t,s,r)}switch(D=r?Hn(r):window,t){case"focusin":(Ed(D)||D.contentEditable==="true")&&(Ml=D,Vo=r,Xn=null);break;case"focusout":Xn=Vo=Ml=null;break;case"mousedown":Qo=!0;break;case"contextmenu":case"mouseup":case"dragend":Qo=!1,Od(g,a,f);break;case"selectionchange":if(uh)break;case"keydown":case"keyup":Od(g,a,f)}var z;if(Kr)t:{switch(t){case"compositionstart":var x="onCompositionStart";break t;case"compositionend":x="onCompositionEnd";break t;case"compositionupdate":x="onCompositionUpdate";break t}x=void 0}else Cl?p0(t,a)&&(x="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(x="onCompositionStart");x&&(g0&&a.locale!=="ko"&&(Cl||x!=="onCompositionStart"?x==="onCompositionEnd"&&Cl&&(z=v0()):(oa=f,Zr="value"in oa?oa.value:oa.textContent,Cl=!0)),D=$i(r,x),0<D.length&&(x=new yd(x,t,null,a,f),g.push({event:x,listeners:D}),z?x.data=z:(z=h0(a),z!==null&&(x.data=z)))),(z=Fp?Wp(t,a):$p(t,a))&&(x=$i(r,"onBeforeInput"),0<x.length&&(D=new yd("onBeforeInput","beforeinput",null,a,f),g.push({event:D,listeners:x}),D.data=z)),Fh(g,t,r,a,f)}m1(g,e)})}function ou(t,e,a){return{instance:t,listener:e,currentTarget:a}}function $i(t,e){for(var a=e+"Capture",l=[];t!==null;){var n=t,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=Pn(t,a),n!=null&&l.unshift(ou(t,n,u)),n=Pn(t,e),n!=null&&l.push(ou(t,n,u))),t.tag===3)return l;t=t.return}return[]}function $h(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function pm(t,e,a,l,n){for(var u=e._reactName,i=[];a!==null&&a!==l;){var c=a,o=c.alternate,r=c.stateNode;if(c=c.tag,o!==null&&o===l)break;c!==5&&c!==26&&c!==27||r===null||(o=r,n?(r=Pn(a,u),r!=null&&i.unshift(ou(a,r,o))):n||(r=Pn(a,u),r!=null&&i.push(ou(a,r,o)))),a=a.return}i.length!==0&&t.push({event:e,listeners:i})}var Ih=/\r\n?/g,Ph=/\u0000|\uFFFD/g;function hm(t){return(typeof t=="string"?t:""+t).replace(Ih,`
`).replace(Ph,"")}function g1(t,e){return e=hm(e),hm(t)===e}function V(t,e,a,l,n,u){switch(a){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||Wl(t,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&Wl(t,""+l);else return;break;case"className":Qu(t,"class",l);break;case"tabIndex":Qu(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Qu(t,a,l);break;case"style":d0(t,l,u);return;case"data":if(e!=="object"){Qu(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=ci(l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(e!=="input"&&V(t,e,"name",n.name,n,null),V(t,e,"formEncType",n.formEncType,n,null),V(t,e,"formMethod",n.formMethod,n,null),V(t,e,"formTarget",n.formTarget,n,null)):(V(t,e,"encType",n.encType,n,null),V(t,e,"method",n.method,n,null),V(t,e,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=ci(l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=be);return;case"onScroll":l!=null&&R("scroll",t);return;case"onScrollEnd":l!=null&&R("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(b(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=ci(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":R("beforetoggle",t),R("toggle",t),ii(t,"popover",l);break;case"xlinkActuate":Ce(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ce(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ce(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ce(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ce(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ce(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ce(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ce(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ce(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ii(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Sp.get(a)||a,ii(t,a,l);else return}B=!0}function xr(t,e,a,l,n,u){switch(a){case"style":d0(t,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(b(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof l=="string")Wl(t,l);else if(typeof l=="number"||typeof l=="bigint")Wl(t,""+l);else return;break;case"onScroll":l!=null&&R("scroll",t);return;case"onScrollEnd":l!=null&&R("scrollend",t);return;case"onClick":l!=null&&(t.onclick=be);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!i0.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),u=a.slice(2,n?a.length-7:void 0),e=t[Yt]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(u,e,n),typeof l=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,l,n);break t}B=!0,a in t?t[a]=l:l===!0?t.setAttribute(a,""):ii(t,a,l)}return}B=!0}function bt(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":R("error",t),R("load",t);var l=!1,n=!1,u;for(u in a)if(a.hasOwnProperty(u)){var i=a[u];if(i!=null)switch(u){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:V(t,e,u,i,a,null)}}n&&V(t,e,"srcSet",a.srcSet,a,null),l&&V(t,e,"src",a.src,a,null);return;case"input":R("invalid",t);var c=u=i=n=null,o=null,r=null;for(l in a)if(a.hasOwnProperty(l)){var f=a[l];if(f!=null)switch(l){case"name":n=f;break;case"type":i=f;break;case"checked":o=f;break;case"defaultChecked":r=f;break;case"value":u=f;break;case"defaultValue":c=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(b(137,e));break;default:V(t,e,l,f,a,null)}}r0(t,u,c,o,r,i,n,!1);return;case"select":R("invalid",t),l=i=u=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case"value":u=c;break;case"defaultValue":i=c;break;case"multiple":l=c;default:V(t,e,n,c,a,null)}e=u,a=i,t.multiple=!!l,e!=null?Ll(t,!!l,e,!1):a!=null&&Ll(t,!!l,a,!0);return;case"textarea":R("invalid",t),u=n=l=null;for(i in a)if(a.hasOwnProperty(i)&&(c=a[i],c!=null))switch(i){case"value":l=c;break;case"defaultValue":n=c;break;case"children":u=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(b(91));break;default:V(t,e,i,c,a,null)}f0(t,l,n,u);return;case"option":for(o in a)a.hasOwnProperty(o)&&(l=a[o],l!=null)&&(o==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":V(t,e,o,l,a,null));return;case"dialog":R("beforetoggle",t),R("toggle",t),R("cancel",t),R("close",t);break;case"iframe":case"object":R("load",t);break;case"video":case"audio":for(l=0;l<cu.length;l++)R(cu[l],t);break;case"image":R("error",t),R("load",t);break;case"details":R("toggle",t);break;case"embed":case"source":case"link":R("error",t),R("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:V(t,e,r,l,a,null)}return;default:if(Vr(e)){for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!==void 0&&xr(t,e,f,l,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(l=a[c],l!=null&&V(t,e,c,l,a,null))}var ty={};function ey(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,u=null,i=null,c=null,o=null,r=null,f=null;for(m in a){var g=a[m];if(a.hasOwnProperty(m)&&g!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":o=g;default:l.hasOwnProperty(m)||V(t,e,m,null,l,g)}}for(var s in l){var m=l[s];if(g=a[s],l.hasOwnProperty(s)&&(m!=null||g!=null))switch(s){case"type":m!==g&&(B=!0),u=m;break;case"name":m!==g&&(B=!0),n=m;break;case"checked":m!==g&&(B=!0),r=m;break;case"defaultChecked":m!==g&&(B=!0),f=m;break;case"value":m!==g&&(B=!0),i=m;break;case"defaultValue":m!==g&&(B=!0),c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(b(137,e));break;default:m!==g&&V(t,e,s,m,l,g)}}qo(t,i,c,o,r,f,u,n);return;case"select":m=i=c=s=null;for(u in a)if(o=a[u],a.hasOwnProperty(u)&&o!=null)switch(u){case"value":break;case"multiple":m=o;default:l.hasOwnProperty(u)||V(t,e,u,null,l,o)}for(n in l)if(u=l[n],o=a[n],l.hasOwnProperty(n)&&(u!=null||o!=null))switch(n){case"value":u!==o&&(B=!0),s=u;break;case"defaultValue":u!==o&&(B=!0),c=u;break;case"multiple":u!==o&&(B=!0),i=u;default:u!==o&&V(t,e,n,u,l,o)}e=c,a=i,l=m,s!=null?Ll(t,!!a,s,!1):!!l!=!!a&&(e!=null?Ll(t,!!a,e,!0):Ll(t,!!a,a?[]:"",!1));return;case"textarea":m=s=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:V(t,e,c,null,l,n)}for(i in l)if(n=l[i],u=a[i],l.hasOwnProperty(i)&&(n!=null||u!=null))switch(i){case"value":n!==u&&(B=!0),s=n;break;case"defaultValue":n!==u&&(B=!0),m=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(b(91));break;default:n!==u&&V(t,e,i,n,l,u)}s0(t,s,m);return;case"option":for(var y in a)s=a[y],a.hasOwnProperty(y)&&s!=null&&!l.hasOwnProperty(y)&&(y==="selected"?t.selected=!1:V(t,e,y,null,l,s));for(o in l)s=l[o],m=a[o],l.hasOwnProperty(o)&&s!==m&&(s!=null||m!=null)&&(o==="selected"?(s!==m&&(B=!0),t.selected=s&&typeof s!="function"&&typeof s!="symbol"):V(t,e,o,s,l,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in a)s=a[S],a.hasOwnProperty(S)&&s!=null&&!l.hasOwnProperty(S)&&V(t,e,S,null,l,s);for(r in l)if(s=l[r],m=a[r],l.hasOwnProperty(r)&&s!==m&&(s!=null||m!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(b(137,e));break;default:V(t,e,r,s,l,m)}return;default:if(Vr(e)){for(var _ in a)s=a[_],a.hasOwnProperty(_)&&s!==void 0&&!l.hasOwnProperty(_)&&xr(t,e,_,void 0,l,s);for(f in l)s=l[f],m=a[f],!l.hasOwnProperty(f)||s===m||s===void 0&&m===void 0||xr(t,e,f,s,l,m);return}}for(var v in a)s=a[v],a.hasOwnProperty(v)&&s!=null&&!l.hasOwnProperty(v)&&V(t,e,v,null,l,s);for(g in l)s=l[g],m=a[g],!l.hasOwnProperty(g)||s===m||s==null&&m==null||V(t,e,g,s,l,m)}function ym(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ay(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],u=n.transferSize,i=n.initiatorType,c=n.duration;if(u&&c&&ym(i)){for(i=0,c=n.responseEnd,l+=1;l<a.length;l++){var o=a[l],r=o.startTime;if(r>c)break;var f=o.transferSize,g=o.initiatorType;f&&ym(g)&&(o=o.responseEnd,i+=f*(o<c?1:(c-r)/(o-r)))}if(--l,e+=8*(u+i)/(n.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Or=null,Ar=null;function ru(t){return t.nodeType===9?t:t.ownerDocument}function bm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function p1(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function h1(t,e,a,l){return a=ru(a).createElement(t),a[gt]=l,a[Yt]=e,bt(a,t,e),dt(a),a}function Dr(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var zo=null;function ly(){var t=window.event;return t&&t.type==="popstate"?t===zo?!1:(zo=t,!0):(zo=null,!1)}var As=typeof setTimeout=="function"?setTimeout:void 0,ny=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,Tm=typeof requestAnimationFrame=="function"?requestAnimationFrame:As,uy=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(t){return Sm.resolve(null).then(t).catch(iy)}:As;function iy(t){setTimeout(function(){throw t})}function Da(t){return t==="head"}function Em(t,e){var a=e,l=0;do{var n=a.nextSibling;if(t.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(n),cn(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")No(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,No(a);for(var u=a.firstChild;u;){var i=u.nextSibling,c=u.nodeName;u[yu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=i}}else a==="body"&&No(t.ownerDocument.body);a=n}while(a);cn(e)}function zm(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function y1(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var l=1;else for(var n=l=0;n<e.length;n++){var u=e[n];0<u.width&&0<u.height&&l++}l===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function b1(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function S1(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Cr(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return S1(e,a,t)}function cy(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return S1(e,a,t)}function oy(t){return t.documentElement.clientHeight}function ry(t){this.addEventListener("load",t),this.addEventListener("error",t)}function sy(t,e,a,l,n,u,i,c,o){var r=e.nodeType===9?e:e.ownerDocument;try{var f=r.startViewTransition({update:function(){var s=r.defaultView,m=s.navigation&&s.navigation.transition,y=r.fonts.status;l();var S=[];if(y==="loaded"&&(oy(r),r.fonts.status==="loading"&&S.push(r.fonts.ready)),y=S.length,t!==null)for(var _=t.suspenseyImages,v=0,d=0;d<_.length;d++){var p=_[d];if(!p.complete){var h=p.getBoundingClientRect();if(0<h.bottom&&0<h.right&&h.top<s.innerHeight&&h.left<s.innerWidth){if(v+=R1(p),v>Ei){S.length=y;break}p=new Promise(ry.bind(p)),S.push(p)}}}if(0<S.length)return s=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(n,n),(m?Promise.allSettled([m.finished,s]):s).then(u,u);if(n(),m)return m.finished.then(u,u);u()},types:a});r.__reactViewTransition=f;var g=[];return f.ready.then(function(){for(var s=r.documentElement.getAnimations({subtree:!0}),m=0;m<s.length;m++){var y=s[m],S=y.effect,_=S.pseudoElement;if(_!=null&&_.startsWith("::view-transition")){g.push(y),y=S.getKeyframes();for(var v=_=void 0,d=!0,p=0;p<y.length;p++){var h=y[p],E=h.width;if(_===void 0)_=E;else if(_!==E){d=!1;break}if(E=h.height,v===void 0)v=E;else if(v!==E){d=!1;break}delete h.width,delete h.height,h.transform==="none"&&delete h.transform}d&&_!==void 0&&v!==void 0&&(S.setKeyframes(y),d=getComputedStyle(S.target,S.pseudoElement),d.width!==_||d.height!==v)&&(d=y[0],d.width=_,d.height=v,d=y[y.length-1],d.width=_,d.height=v,S.setKeyframes(y))}}i()},function(s){r.__reactViewTransition===f&&(r.__reactViewTransition=null);try{typeof s=="object"&&s!==null&&s.name==="InvalidStateError"&&(s.message==="View transition was skipped because document visibility state is hidden."||s.message==="Skipping view transition because document visibility state has become hidden."||s.message==="Skipping view transition because viewport size changed."||s.message==="Transition was aborted because of invalid state")&&(s=null),s!==null&&o(s)}finally{l(),n(),i()}}),f.finished.finally(function(){for(var s=0;s<g.length;s++)g[s].cancel();r.__reactViewTransition===f&&(r.__reactViewTransition=null),c()}),f}catch{return l(),n(),i(),null}}function Xa(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Xa.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:K({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Xa.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var u=a[n].effect;u!==null&&u.target===t&&u.pseudoElement===e&&l.push(a[n])}return l};Xa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function T1(t){return{name:t,group:new Xa("group",t),imagePair:new Xa("image-pair",t),old:new Xa("old",t),new:new Xa("new",t)}}function Kt(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Kt.prototype.addEventListener=function(t,e,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(E1(u,t,e,a)===-1){var i=this,c=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(c=function(o){i.removeEventListener(t,e,a),typeof e=="function"?e.call(this,o):e.handleEvent(o)}),l!==null&&(n=i.removeEventListener.bind(i,t,e,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=an(a),u.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:c,cleanup:n}),wt(this._fragmentFiber.child,!1,fy,t,c,l)}this._eventListeners=u}};function fy(t,e,a,l){return ot(t).addEventListener(e,a,l),!1}Kt.prototype.removeEventListener=function(t,e,a){var l=this._eventListeners;if(l!==null&&(e=E1(l,t,e,a),e!==-1)){var n=l[e];a=n.attachedListener;var u=n.cleanup;n=an(n.optionsOrUseCapture),wt(this._fragmentFiber.child,!1,dy,t,a,n),l.splice(e,1),u!==null&&u()}};function dy(t,e,a,l){return ot(t).removeEventListener(e,a,l),!1}function an(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function _m(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function E1(t,e,a,l){if(t.length===0)return-1;l=_m(l);for(var n=0;n<t.length;n++){var u=t[n];if(u.type===e&&u.listener===a&&_m(u.optionsOrUseCapture)===l)return n}return-1}Kt.prototype.dispatchEvent=function(t){var e=el(this._fragmentFiber);if(e===null)return!0;e=ot(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var u=a[n];l.addEventListener(u.type,u.attachedListener,an(u.optionsOrUseCapture))}if(e.appendChild(l),t=l.dispatchEvent(t),a)for(n=0;n<a.length;n++)u=a[n],l.removeEventListener(u.type,u.attachedListener,an(u.optionsOrUseCapture));return e.removeChild(l),t}return e.dispatchEvent(t)};Kt.prototype.focus=function(t){wt(this._fragmentFiber.child,!0,z1,t,void 0,void 0)};function z1(t,e){return t.tag===6?!1:(t=ot(t),_y(t,e))}Kt.prototype.focusLast=function(t){var e=[];wt(this._fragmentFiber.child,!0,Ds,e,void 0,void 0);for(var a=e.length-1;0<=a&&!z1(e[a],t);a--);};function Ds(t,e){return e.push(t),!1}Kt.prototype.blur=function(){var t=el(this._fragmentFiber);t!==null&&(t=ot(t),t=ru(t).activeElement,t!==null&&wt(this._fragmentFiber.child,!1,my,t,void 0,void 0))};function my(t,e){return t.tag===6?!1:(t=ot(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Kt.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),wt(this._fragmentFiber.child,!1,vy,t,void 0,void 0)};function vy(t,e){return t.tag===6||(t=ot(t),e.observe(t)),!1}Kt.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),wt(this._fragmentFiber.child,!1,gy,t,void 0,void 0);for(var a=e=0;a<ie.length;a++){var l=ie[a];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):ie[e++]=l}ie.length=e}};function gy(t,e){return t.tag===6||(t=ot(t),e.unobserve(t)),!1}var ie=[],_o=!1;function py(t,e,a){ie.push({fragmentInstance:t,observer:e,instance:a}),_o||(_o=!0,Ny(function(){_o=!1;var l=ie;ie=[];for(var n=0;n<l.length;n++){var u=l[n];u.observer.unobserve(u.instance)}}))}Kt.prototype.getClientRects=function(){var t=[];return wt(this._fragmentFiber.child,!1,hy,t,void 0,void 0),t};function hy(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=ot(t),e.push.apply(e,t.getClientRects());return!1}Kt.prototype.getRootNode=function(t){var e=el(this._fragmentFiber);return e===null?this:ot(e).getRootNode(t)};Kt.prototype.compareDocumentPosition=function(t){var e=el(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];wt(this._fragmentFiber.child,!1,Ds,a,void 0,void 0);var l=ot(e);if(a.length===0){if(a=l,ld(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var n=l=a.compareDocumentPosition(t);return a===t?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=jm(e)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(t=ot(a).compareDocumentPosition(t),n=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=ot(a[0]),n=ot(a[a.length-1]);var u=ld(this._fragmentFiber)?e.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=e.compareDocumentPosition(t),c=n.compareDocumentPosition(t),o=i&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=l&&u&&i&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===t||u&&n===t||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===t||!u&&n===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||yy(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function yy(t,e,a,l,n){var u=Ga(n);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=n.ownerDocument,n===u||n===u.documentElement||n===u.body;t:{for(u=e,e=el(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===a)&&(e=Oo(a,u,nd),e===null?e=!1:(wt(e,!0,Jg,u,a),u=xl,xl=null,e=u!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===l)&&(e=Oo(l,u,nd),e===null?e=!1:(wt(e,!0,Fg,u,l),u=xl,xo=xl=null,e=u!==null)),e):!1}function Nm(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Kt.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(b(566));var e=[];wt(this._fragmentFiber.child,!1,Ds,e,void 0,void 0);var a=t!==!1;if(e.length===0){var l=jm(this._fragmentFiber);if(l=a?l[1]||l[0]||el(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=ot(l),Nm(t,a);return}if(l=ot(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=a?e.length-1:0;l!==(a?-1:e.length);){var n=e[l];n.tag===6?(n=ot(n),Nm(n,a)):ot(n).scrollIntoView(t),l+=a?-1:1}};function by(t,e){return t=ot(t),_1(t,e),!1}function _1(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function N1(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];t.addEventListener(n.type,n.attachedListener,an(n.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){for(var i=0,c=0;c<ie.length;c++){var o=ie[c];(o.fragmentInstance!==e||o.observer!==u||o.instance!==t)&&(ie[i++]=o)}ie.length=i,u.observe(t)}),_1(t,e))}function Sy(t,e){var a=e._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];t.removeEventListener(n.type,n.attachedListener,an(n.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?py(e,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Mr(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Mr(a),ec(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Ty(t,e,a,l){for(;t.nodeType===1;){var n=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[yu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=ee(t.nextSibling),t===null)break}return null}function Ey(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ee(t.nextSibling),t===null))return null;return t}function x1(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ee(t.nextSibling),t===null))return null;return t}function Rr(t){return t.data==="$?"||t.data==="$~"}function Cs(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function zy(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function ee(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Ur=null;function xm(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return ee(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Om(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function _y(t,e){function a(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return l}function Ny(t){Tm(function(){Tm(function(e){return t(e)})})}function O1(t,e,a){switch(e=ru(a),t){case"html":if(t=e.documentElement,!t)throw Error(b(452));return t;case"head":if(t=e.head,!t)throw Error(b(453));return t;case"body":if(t=e.body,!t)throw Error(b(454));return t;default:throw Error(b(451))}}function A1(t,e,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&V(t,e,l,null,ty,n)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===be&&(t.onclick=null),ec(t)}function No(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ec(t)}var ae=new Map,Am=new Set;function su(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ze=L.d;L.d={f:xy,r:Oy,D:Ay,C:Dy,L:Cy,m:My,X:Uy,S:Ry,M:wy};function xy(){var t=Ze.f(),e=gc();return t||e}function Oy(t){var e=rn(t);e!==null&&e.tag===5&&e.type==="form"?dv(e):Ze.r(t)}var mn=typeof document>"u"?null:document;function D1(t,e,a){var l=mn;if(l&&typeof e=="string"&&e){var n=It(e);n='link[rel="'+t+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),Am.has(n)||(Am.add(n),t={rel:t,crossOrigin:a,href:e},l.querySelector(n)===null&&(e=l.createElement("link"),bt(e,"link",t),dt(e),l.head.appendChild(e)))}}function Ay(t){Ze.D(t),D1("dns-prefetch",t,null)}function Dy(t,e){Ze.C(t,e),D1("preconnect",t,e)}function Cy(t,e,a){Ze.L(t,e,a);var l=mn;if(l&&t&&e){var n='link[rel="preload"][as="'+It(e)+'"]';e==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+It(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+It(a.imageSizes)+'"]')):n+='[href="'+It(t)+'"]';var u=n;switch(e){case"style":u=ln(t);break;case"script":u=vn(t)}if(!(ae.has(u)||(t=K({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),ae.set(u,t),l.querySelector(n)!==null||e==="style"&&l.querySelector(_u(u))||e==="script"&&l.querySelector(Nu(u))))){var i=l.createElement("link");bt(i,"link",t),e==="style"&&(i[Di]=!0,i.onload=i.onerror=function(){n0(i)}),dt(i),l.head.appendChild(i)}}}function My(t,e){Ze.m(t,e);var a=mn;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",n='link[rel="modulepreload"][as="'+It(l)+'"][href="'+It(t)+'"]',u=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=vn(t)}if(!ae.has(u)&&(t=K({rel:"modulepreload",href:t},e),ae.set(u,t),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Nu(u)))return}l=a.createElement("link"),bt(l,"link",t),dt(l),a.head.appendChild(l)}}}function Ry(t,e,a){Ze.S(t,e,a);var l=mn;if(l&&t){var n=ql(l).hoistableStyles,u=ln(t);e=e||"default";var i=n.get(u);if(!i){var c={loading:0,preload:null};if(i=l.querySelector(_u(u)))c.loading=5;else{t=K({rel:"stylesheet",href:t,"data-precedence":e},a),(a=ae.get(u))&&Ms(t,a);var o=i=l.createElement("link");dt(o),bt(o,"link",t),o._p=new Promise(function(r,f){o.onload=r,o.onerror=f}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Si(i,e,l)}i={type:"stylesheet",instance:i,count:1,state:c},n.set(u,i)}}}function Uy(t,e){Ze.X(t,e);var a=mn;if(a&&t){var l=ql(a).hoistableScripts,n=vn(t),u=l.get(n);u||(u=a.querySelector(Nu(n)),u||(t=K({src:t,async:!0},e),(e=ae.get(n))&&Rs(t,e),u=a.createElement("script"),dt(u),bt(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(n,u))}}function wy(t,e){Ze.M(t,e);var a=mn;if(a&&t){var l=ql(a).hoistableScripts,n=vn(t),u=l.get(n);u||(u=a.querySelector(Nu(n)),u||(t=K({src:t,async:!0,type:"module"},e),(e=ae.get(n))&&Rs(t,e),u=a.createElement("script"),dt(u),bt(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(n,u))}}function Dm(t,e,a,l){var n=(n=ma.current)?su(n):null;if(!n)throw Error(b(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ln(a.href),e=ql(n).hoistableStyles,l=e.get(a),l||(l={type:"style",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ln(a.href);var u=ql(n).hoistableStyles,i=u.get(t);if(i||(n=n.ownerDocument||n,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,i),(u=n.querySelector(_u(t)))?u._p||(i.instance=u,i.state.loading=5):(u=ae.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ae.set(t,u)),Yy(n,t,u,i.state))),e&&l===null)throw Error(b(528,""));return i}if(e&&l!==null)throw Error(b(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=vn(a),e=ql(n).hoistableScripts,l=e.get(a),l||(l={type:"script",instance:null,count:0,state:null},e.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,t))}}function ln(t){return'href="'+It(t)+'"'}function _u(t){return'link[rel="stylesheet"]['+t+"]"}function C1(t){return K({},t,{"data-precedence":t.precedence,precedence:null})}function Yy(t,e,a,l){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Di]!==!0){l.loading=1;return}}else e=t.createElement("link"),e[Di]=!0,e.onload=e.onerror=n0.bind(null,e),bt(e,"link",a),dt(e),t.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function vn(t){return'[src="'+It(t)+'"]'}function Nu(t){return"script[async]"+t}function Cm(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+It(a.href)+'"]');if(l)return e.instance=l,dt(l),l;var n=K({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),dt(l),bt(l,"style",n),Si(l,a.precedence,t),e.instance=l;case"stylesheet":n=ln(a.href);var u=t.querySelector(_u(n));if(u)return e.state.loading|=4,e.instance=u,dt(u),u;l=C1(a),(n=ae.get(n))&&Ms(l,n),u=(t.ownerDocument||t).createElement("link"),dt(u);var i=u;return i._p=new Promise(function(c,o){i.onload=c,i.onerror=o}),bt(u,"link",l),e.state.loading|=4,Si(u,a.precedence,t),e.instance=u;case"script":return u=vn(a.src),(n=t.querySelector(Nu(u)))?(e.instance=n,dt(n),n):(l=a,(n=ae.get(u))&&(l=K({},a),Rs(l,n)),t=t.ownerDocument||t,n=t.createElement("script"),dt(n),bt(n,"link",l),t.head.appendChild(n),e.instance=n);case"void":return null;default:throw Error(b(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Si(l,a.precedence,t));return e.instance}function Si(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,u=n,i=0;i<l.length;i++){var c=l[i];if(c.dataset.precedence===e)u=c;else if(u!==n)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Ms(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Rs(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ti=null;function Mm(t,e,a){if(Ti===null){var l=new Map,n=Ti=new Map;n.set(a,l)}else n=Ti,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),n=0;n<a.length;n++){var u=a[n];if(!(u[yu]||u[gt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var i=u.getAttribute(e)||"";i=t+i;var c=l.get(i);c?c.push(u):l.set(i,[u])}}return l}function wr(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function Hy(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Rm(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function M1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function R1(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Um(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=R1(e),t.suspenseyImages.push(e)),t=Ly.bind(t),e.decode().then(t,t))}function By(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=ln(l.href),u=e.querySelector(_u(n));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=fu.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=u,dt(u);return}u=e.ownerDocument||e,l=C1(l),(n=ae.get(n))&&Ms(l,n),u=u.createElement("link"),dt(u);var i=u;i._p=new Promise(function(c,o){i.onload=c,i.onerror=o}),bt(u,"link",l),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=fu.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Ei=0;function qy(t,e){return t.stylesheets&&t.count===0&&zi(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&zi(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&Ei===0&&(Ei=62500*ay());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&zi(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Ei?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function U1(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)zi(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function fu(){this.count--,U1(this)}function Ly(){this.imgCount--,U1(this)}var Ii=null;function zi(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ii=new Map,e.forEach(Gy,t),Ii=null,fu.call(t))}function Gy(t,e){if(!(e.state.loading&4)){var a=Ii.get(t);if(a)var l=a.get(null);else{a=new Map,Ii.set(t,a);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<n.length;u++){var i=n[u];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(a.set(i.dataset.precedence,i),l=i)}l&&a.set(null,l)}n=e.instance,i=n.getAttribute("data-precedence"),u=a.get(i)||l,u===l&&a.set(null,n),a.set(i,n),this.count++,l=fu.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),u?u.parentNode.insertBefore(n,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),e.state.loading|=4}}var nn={$$typeof:ye,Provider:null,Consumer:null,_currentValue:Va,_currentValue2:Va,_threadCount:0};function Xy(t,e,a,l,n,u,i,c,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ic(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ic(0),this.hiddenUpdates=Ic(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function w1(t,e,a,l,n,u,i,c,o,r,f,g){return t=new Xy(t,e,a,i,o,r,f,g,c),e=1,u===!0&&(e|=24),u=Rt(3,null,null,e),t.current=u,u.stateNode=t,e=Ir(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:a,cache:e},es(u),t}function Y1(t){return t?(t=wl,t):wl}function H1(t,e,a,l,n,u){n=Y1(n),l.context===null?l.context=n:l.pendingContext=n,l=ga(e),l.payload={element:a},u=u===void 0?null:u,u!==null&&(l.callback=u),a=pa(t,l,e),a!==null&&(Ut(a,t,e),Qn(a,t,e))}function wm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Us(t,e){wm(t,e),(t=t.alternate)&&wm(t,e)}function B1(t){if(t.tag===13||t.tag===31){var e=nl(t,67108864);e!==null&&Ut(e,t,67108864),Us(t,67108864)}}function Ym(t){if(t.tag===13||t.tag===31){var e=Zt();e=Gr(e);var a=nl(t,e);a!==null&&Ut(a,t,e),Us(t,e)}}var un=!0;function Vy(t,e,a,l){var n=O.T;O.T=null;var u=L.p;try{L.p=2,ws(t,e,a,l)}finally{L.p=u,O.T=n}}function Qy(t,e,a,l){var n=O.T;O.T=null;var u=L.p;try{L.p=8,ws(t,e,a,l)}finally{L.p=u,O.T=n}}function ws(t,e,a,l){if(un){var n=Yr(l);if(n===null)Eo(t,e,l,Pi,a),Hm(t,l);else if(jy(n,t,e,a,l))l.stopPropagation();else if(Hm(t,l),e&4&&-1<Zy.indexOf(t)){for(;n!==null;){var u=rn(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=Ba(u.pendingLanes);if(i!==0){var c=u;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var o=1<<31-Qt(i);c.entanglements[1]|=o,i&=~o}xe(u),(q&6)===0&&(ki=Xt()+500,zu(0,!1))}}break;case 31:case 13:c=nl(u,2),c!==null&&Ut(c,u,2),gc(),Us(u,2)}if(u=Yr(l),u===null&&Eo(t,e,l,Pi,a),u===n)break;n=u}n!==null&&l.stopPropagation()}else Eo(t,e,l,null,a)}}function Yr(t){return t=Qr(t),Ys(t)}var Pi=null;function Ys(t){if(Pi=null,t=Ga(t),t!==null){var e=vu(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=Vm(e),t!==null)return t;t=null}else if(a===31){if(t=Qm(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Pi=t,null}function q1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(np()){case Fm:return 2;case Wm:return 8;case Ai:case up:return 32;case $m:return 268435456;default:return 32}default:return 32}}var Hr=!1,Sa=null,Ta=null,Ea=null,du=new Map,mu=new Map,ia=[],Zy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hm(t,e){switch(t){case"focusin":case"focusout":Sa=null;break;case"dragenter":case"dragleave":Ta=null;break;case"mouseover":case"mouseout":Ea=null;break;case"pointerover":case"pointerout":du.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":mu.delete(e.pointerId)}}function Rn(t,e,a,l,n,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:u,targetContainers:[n]},e!==null&&(e=rn(e),e!==null&&B1(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}function jy(t,e,a,l,n){switch(e){case"focusin":return Sa=Rn(Sa,t,e,a,l,n),!0;case"dragenter":return Ta=Rn(Ta,t,e,a,l,n),!0;case"mouseover":return Ea=Rn(Ea,t,e,a,l,n),!0;case"pointerover":var u=n.pointerId;return du.set(u,Rn(du.get(u)||null,t,e,a,l,n)),!0;case"gotpointercapture":return u=n.pointerId,mu.set(u,Rn(mu.get(u)||null,t,e,a,l,n)),!0}return!1}function L1(t){var e=Ga(t.target);if(e!==null){var a=vu(e);if(a!==null){if(e=a.tag,e===13){if(e=Vm(a),e!==null){t.blockedOn=e,od(t.priority,function(){Ym(a)});return}}else if(e===31){if(e=Qm(a),e!==null){t.blockedOn=e,od(t.priority,function(){Ym(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _i(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Yr(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);Lo=l,a.target.dispatchEvent(l),Lo=null}else return e=rn(a),e!==null&&B1(e),t.blockedOn=a,!1;e.shift()}return!0}function Bm(t,e,a){_i(t)&&a.delete(e)}function Ky(){Hr=!1,Sa!==null&&_i(Sa)&&(Sa=null),Ta!==null&&_i(Ta)&&(Ta=null),Ea!==null&&_i(Ea)&&(Ea=null),du.forEach(Bm),mu.forEach(Bm)}function ni(t,e){t.blockedOn===e&&(t.blockedOn=null,Hr||(Hr=!0,rt.unstable_scheduleCallback(rt.unstable_NormalPriority,Ky)))}var ui=null;function qm(t){ui!==t&&(ui=t,rt.unstable_scheduleCallback(rt.unstable_NormalPriority,function(){ui===t&&(ui=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],n=t[e+2];if(typeof l!="function"){if(Ys(l||a)===null)continue;break}var u=rn(a);u!==null&&(t.splice(e,3),e-=3,er(u,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function cn(t){function e(o){return ni(o,t)}Sa!==null&&ni(Sa,t),Ta!==null&&ni(Ta,t),Ea!==null&&ni(Ea,t),du.forEach(e),mu.forEach(e);for(var a=0;a<ia.length;a++){var l=ia[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ia.length&&(a=ia[0],a.blockedOn===null);)L1(a),a.blockedOn===null&&ia.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],u=a[l+1],i=n[Yt]||null;if(typeof u=="function")i||qm(a);else if(i){var c=null;if(u&&u.hasAttribute("formAction")){if(n=u,i=u[Yt]||null)c=i.formAction;else if(Ys(n)!==null)continue}else c=i.action;typeof c=="function"?a[l+1]=c:(a.splice(l,3),l-=3),qm(a)}}}function G1(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(i){return n=i})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function Hs(t){this._internalRoot=t}yc.prototype.render=Hs.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(b(409));var a=e.current,l=Zt();H1(a,l,t,e,null,null)};yc.prototype.unmount=Hs.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;H1(t.current,2,null,t,null,null),gc(),e[on]=null}};function yc(t){this._internalRoot=t}yc.prototype.unstable_scheduleHydration=function(t){if(t){var e=l0();t={blockedOn:null,target:t,priority:e};for(var a=0;a<ia.length&&e!==0&&e<ia[a].priority;a++);ia.splice(a,0,t),a===0&&L1(t)}};var Lm=Gm.version;if(Lm!=="19.3.1")throw Error(b(527,Lm,"19.3.1"));L.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(b(188)):(t=Object.keys(t).join(","),Error(b(268,t)));return t=kg(e),t=t!==null?Zm(t):null,t=t===null?null:t.stateNode,t};var ky={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Un=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Un.isDisabled&&Un.supportsFiber))try{gu=Un.inject(ky),Vt=Un}catch{}var Un;bc.createRoot=function(t,e){if(!Xm(t))throw Error(b(299));var a=!1,l="",n=Sv,u=Tv,i=Ev;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=w1(t,1,!1,null,null,a,l,null,n,u,i,G1),t[on]=e.current,Os(t),new Hs(e)};bc.hydrateRoot=function(t,e,a){if(!Xm(t))throw Error(b(299));var l=!1,n="",u=Sv,i=Tv,c=Ev,o=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),e=w1(t,1,!0,e,a??null,l,n,o,u,i,c,G1),e.context=Y1(null),a=e.current,l=Zt(),l=Gr(l),n=ga(l),n.callback=null,pa(a,n,l),a=l,e.current.lanes=a,hu(e,a),xe(e),t[on]=e.current,Os(t),new yc(e)};bc.version="19.3.1"});var Z1=fe((Wb,Q1)=>{"use strict";function V1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(V1)}catch(t){console.error(t)}}V1(),Q1.exports=X1()});var K1=fe(Sc=>{"use strict";var Jy=Symbol.for("react.transitional.element"),Fy=Symbol.for("react.fragment");function j1(t,e,a){var l=null;if(a!==void 0&&(l=""+a),e.key!==void 0&&(l=""+e.key),"key"in e){a={};for(var n in e)n!=="key"&&(a[n]=e[n])}else a=e;return e=a.ref,{$$typeof:Jy,type:t,key:l,ref:e!==void 0?e:null,props:a}}Sc.Fragment=Fy;Sc.jsx=j1;Sc.jsxs=j1});var N=fe((Ib,k1)=>{"use strict";k1.exports=K1()});var Ru=T(H()),gg=T(Z1());var Bs=T(H()),xu=T(N()),Wy=`
:root {
  --tilt-perspective: 1000px;
  --tilt-return: 1000ms;
  --tilt-return-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --tilt-follow: 400ms;
  --tilt-follow-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --tilt-glare-opacity: 0.32;
  --tilt-glare-fade: 300ms;
  --tilt-glare-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* The outer wrapper is the flat hit area; touch-action:none
   lets a finger drag tilt the card instead of scrolling the
   page, so tap-hold-drag works on mobile. */
.t-tilt { touch-action: none; }
/* The card tilts toward the pointer via rotateX/rotateY fed
   from JS; on leave it eases back to flat. A separate
   .is-tilting class swaps in a short linear follow while the
   pointer moves so the tilt tracks the cursor 1:1. */
.t-tilt-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  transform:
    perspective(var(--tilt-perspective))
    rotateX(var(--tilt-rx, 0deg))
    rotateY(var(--tilt-ry, 0deg));
  transform-style: preserve-3d;
  transition: transform var(--tilt-return) var(--tilt-return-ease);
  will-change: transform;
}
.t-tilt-card.is-tilting {
  transition: transform var(--tilt-follow) var(--tilt-follow-ease);
}
/* Cursor-tracked glare: layered soft circles that add like
   light (screen blend) at the pointer position. */
.t-tilt-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: screen;
  background:
    radial-gradient(circle 95px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),
      rgba(255,255,255,0.48), rgba(255,255,255,0.06) 52%, rgba(255,255,255,0) 84%),
    radial-gradient(circle 200px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),
      rgba(255,255,255,0.22), rgba(255,255,255,0.04) 58%, rgba(255,255,255,0) 78%),
    radial-gradient(circle 360px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),
      rgba(255,255,255,0.10), rgba(255,255,255,0) 88%);
  transition: opacity var(--tilt-glare-fade) var(--tilt-glare-ease);
}
.t-tilt.is-hover .t-tilt-glare { opacity: var(--tilt-glare-opacity); }

@media (prefers-reduced-motion: reduce) {
  .t-tilt-card { transform: none !important; transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p19")){let t=document.createElement("style");t.id="transitions-p19",t.textContent=Wy,document.head.appendChild(t)}function qs({children:t,max:e=32}){let a=(0,Bs.useRef)(null),l=(0,Bs.useRef)(null);return(0,xu.jsx)("div",{ref:a,className:"t-tilt",onPointerMove:i=>{let c=a.current,o=l.current;if(!c||!o)return;let r=c.getBoundingClientRect(),f=Math.min(1,Math.max(0,(i.clientX-r.left)/r.width)),g=Math.min(1,Math.max(0,(i.clientY-r.top)/r.height));c.classList.add("is-hover"),o.classList.add("is-tilting"),o.style.setProperty("--tilt-ry",((f-.5)*e).toFixed(2)+"deg"),o.style.setProperty("--tilt-rx",((.5-g)*e).toFixed(2)+"deg"),o.style.setProperty("--tilt-gx",(f*100).toFixed(1)+"%"),o.style.setProperty("--tilt-gy",(g*100).toFixed(1)+"%")},onPointerLeave:()=>{let i=a.current,c=l.current;i&&i.classList.remove("is-hover"),c&&(c.classList.remove("is-tilting"),c.style.setProperty("--tilt-rx","0deg"),c.style.setProperty("--tilt-ry","0deg"))},children:(0,xu.jsxs)("div",{ref:l,className:"t-tilt-card",children:[t,(0,xu.jsx)("div",{className:"t-tilt-glare","aria-hidden":"true"})]})})}var J1=T(H()),je=T(N()),$y=`
:root {
  --acc-expand: 250ms;
  --acc-collapse: 250ms;
  --acc-chevron: 250ms;
  --acc-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* grid-template-rows 0fr \u2192 1fr gives a clean height animation
   with no JS measurement; the inner element clips overflow. */
.t-acc-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--acc-collapse) var(--acc-ease);
}
.t-acc[data-open="true"] .t-acc-panel {
  grid-template-rows: 1fr;
  transition: grid-template-rows var(--acc-expand) var(--acc-ease);
}
.t-acc-panel-inner {
  overflow: hidden;
  opacity: 0;
  filter: blur(2px);
  transition:
    opacity var(--acc-collapse) var(--acc-ease),
    filter var(--acc-collapse) var(--acc-ease);
}
.t-acc[data-open="true"] .t-acc-panel-inner {
  opacity: 1;
  filter: blur(0);
  transition:
    opacity var(--acc-expand) var(--acc-ease),
    filter var(--acc-expand) var(--acc-ease);
}
/* Flip the chevron vertically to turn the "v" into a "^".
   scaleY(-1) about the centre passes through a flat line at
   the midpoint (same look as a \`d:\` path morph) but animates
   in every browser, unlike CSS \`d:\` morphing (Chromium only).
   The chevron path is symmetric about the 16x16 viewBox
   centre, so the flip lands exactly on the "^"; non-scaling
   -stroke keeps the stroke width constant through the flip. */
.t-acc-chevron {
  display: inline-flex;
  transform: scaleY(1);
  transform-origin: center;
  transition: transform var(--acc-chevron) var(--acc-ease);
}
.t-acc-chevron path { vector-effect: non-scaling-stroke; }
.t-acc[data-open="true"] .t-acc-chevron {
  transform: scaleY(-1);
}

@media (prefers-reduced-motion: reduce) {
  .t-acc-panel, .t-acc-panel-inner, .t-acc-chevron {
    transition: none !important;
  }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p21")){let t=document.createElement("style");t.id="transitions-p21",t.textContent=$y,document.head.appendChild(t)}function Ls({title:t,children:e}){let[a,l]=(0,J1.useState)(!1);return(0,je.jsxs)("div",{className:"t-acc","data-open":a?"true":"false",children:[(0,je.jsxs)("button",{type:"button",className:"t-acc-head","aria-expanded":a?"true":"false",onClick:()=>l(n=>!n),children:[t,(0,je.jsx)("span",{className:"t-acc-chevron","aria-hidden":"true",children:(0,je.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:(0,je.jsx)("path",{d:"M4 6.5L8 10.5L12 6.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),(0,je.jsx)("div",{className:"t-acc-panel",children:(0,je.jsx)("div",{className:"t-acc-panel-inner",children:e})})]})}var F1=T(H()),Gs=T(N()),Iy=`
:root {
  --avatar-lift: -4px;
  --avatar-dur: 320ms;
  --avatar-scale: 1.05;
  --avatar-falloff: 0.45;
  --avatar-ease-in: cubic-bezier(0.22, 1, 0.36, 1);
  --avatar-ease-out: cubic-bezier(0.34, 3.85, 0.64, 1);
}

/* Hover-spring transition only \u2014 bring your own avatar/chip
   styling (size, shape, border, stacking, background). */
.t-avatar {
  transform-origin: center;
  /* translateY before scale so scale doesn't amplify the lift offset. */
  transform:
    translateY(var(--shift, 0px))
    scale(var(--scale-active, 1));
  transition: transform var(--avatar-dur) var(--avatar-ease-in);
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .t-avatar { transition: none !important; transform: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p11")){let t=document.createElement("style");t.id="transitions-p11",t.textContent=Iy,document.head.appendChild(t)}function Xs({items:t}){let e=(0,F1.useRef)(null),a=(l,n)=>{if(!e.current)return;let u=getComputedStyle(document.documentElement),i=(m,y)=>{let S=parseFloat(u.getPropertyValue(m));return Number.isFinite(S)?S:y},c=(m,y)=>u.getPropertyValue(m).trim()||y,o=i("--avatar-lift",-4),r=i("--avatar-falloff",.45),f=i("--avatar-scale",1.05),g=n==="out"?c("--avatar-ease-out","cubic-bezier(0.34, 3.85, 0.64, 1)"):c("--avatar-ease-in","cubic-bezier(0.22, 1, 0.36, 1)");e.current.querySelectorAll(".t-avatar").forEach((m,y)=>{if(m.style.transitionTimingFunction=g,l==null){m.style.setProperty("--shift","0px"),m.style.setProperty("--scale-active","1");return}let S=Math.abs(y-l);m.style.setProperty("--shift",(o*Math.pow(r,S)).toFixed(3)+"px"),m.style.setProperty("--scale-active",y===l?String(f):"1")})};return(0,Gs.jsx)("div",{ref:e,onMouseLeave:()=>a(null,"out"),children:t.map((l,n)=>(0,Gs.jsx)("div",{className:"t-avatar",onMouseEnter:()=>a(n,"in"),children:l},n))})}var W1=T(H()),il=T(N()),Py=`
:root {
  --resize-dur: 300ms;
  --resize-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-resize {
  transition:
    width  var(--resize-dur) var(--resize-ease),
    height var(--resize-dur) var(--resize-ease);
  will-change: width, height;
}

@media (prefers-reduced-motion: reduce) {
  .t-resize { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p4")){let t=document.createElement("style");t.id="transitions-p4",t.textContent=Py,document.head.appendChild(t)}function Vs(){let[t,e]=(0,W1.useState)(!1);return(0,il.jsxs)(il.Fragment,{children:[(0,il.jsx)("button",{type:"button",onClick:()=>e(a=>!a),children:t?"Expand":"Shrink"}),(0,il.jsx)("div",{className:"t-resize",style:{width:t?160:260,height:t?100:180}})]})}var cl=T(H()),gn=T(N()),tb=`
:root {
  --check-box: 150ms;
  --check-draw: 350ms;
  --check-delay: 0ms;
  --check-uncheck: 150ms;
  --check-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-check {
  transition:
    background var(--check-box) var(--check-ease),
    box-shadow var(--check-box) var(--check-ease);
}
.t-check svg path {
  stroke-dasharray: var(--check-len, 15);
  stroke-dashoffset: var(--check-len, 15);
  transition: stroke-dashoffset var(--check-uncheck) var(--check-ease);
}
.t-check[aria-checked="true"] svg path {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset var(--check-draw) var(--check-ease) var(--check-delay);
}

@media (prefers-reduced-motion: reduce) {
  .t-check, .t-check svg path { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p25")){let t=document.createElement("style");t.id="transitions-p25",t.textContent=tb,document.head.appendChild(t)}function Qs({label:t}){let[e,a]=(0,cl.useState)(!1),l=(0,cl.useRef)(null),n=(0,cl.useRef)(null);return(0,cl.useEffect)(()=>{let u=n.current.getTotalLength();l.current.style.setProperty("--check-len",String(Math.ceil(u)+1))},[]),(0,gn.jsxs)("label",{className:"t-field",onClick:()=>a(u=>!u),children:[(0,gn.jsx)("button",{ref:l,type:"button",className:"t-check",role:"checkbox","aria-checked":e,children:(0,gn.jsx)("svg",{width:"10",height:"10",viewBox:"0 0 10.1668 10.1668",fill:"none",children:(0,gn.jsx)("path",{ref:n,d:"M1 5.52L3.92 9.17L9.17 1",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),t]})}var pn=T(H()),ol=T(N()),eb=`
:root {
  --morph-open-dur: 350ms;
  --morph-close-dur: 250ms;
  --morph-ease: cubic-bezier(0.34, 1.25, 0.64, 1);
  --morph-close-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --morph-r-closed: 40px;
  --morph-r-open: 20px;
  --morph-fade-dur: 200ms;
  --morph-slide: 40px;
  --morph-rotate: 45deg;
  --morph-scale: 0.97;
  --morph-blur: 2px;
}

/* Closed: a small circular button. Open: a rounded panel.
   Width/height/border-radius animate; the open state uses a
   bouncier ease than the close. */
.t-morph {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: var(--morph-r-closed);
  overflow: hidden;
  transition:
    width var(--morph-close-dur) var(--morph-close-ease),
    height var(--morph-close-dur) var(--morph-close-ease),
    border-radius var(--morph-close-dur) var(--morph-close-ease);
}
.t-morph[data-open="true"] {
  width: 183px;
  height: 172px;
  border-radius: var(--morph-r-open);
  transition:
    width var(--morph-open-dur) var(--morph-ease),
    height var(--morph-open-dur) var(--morph-ease),
    border-radius var(--morph-open-dur) var(--morph-ease);
}
/* Plus fades + slides out and the icon rotates into an \xD7. */
.t-morph-plus {
  position: absolute;
  inset: auto 0 0 auto;
  width: 40px; height: 40px;
  display: grid; place-items: center;
  border: 0; background: transparent; cursor: pointer;
  transition:
    opacity var(--morph-fade-dur) var(--morph-close-ease),
    transform var(--morph-open-dur) var(--morph-close-ease),
    filter var(--morph-fade-dur) var(--morph-close-ease);
}
.t-morph-plus svg {
  transition: transform var(--morph-open-dur) var(--morph-close-ease);
}
.t-morph[data-open="true"] .t-morph-plus {
  opacity: 0;
  transform: translateX(calc(-1 * var(--morph-slide)));
  filter: blur(var(--morph-blur));
  pointer-events: none;
}
.t-morph[data-open="true"] .t-morph-plus svg {
  transform: scale(var(--morph-scale)) rotate(var(--morph-rotate));
}
/* Menu starts slid in + scaled + blurred; reveals on open. */
.t-morph-menu {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: translateX(var(--morph-slide)) scale(var(--morph-scale));
  filter: blur(var(--morph-blur));
  pointer-events: none;
  transition:
    opacity var(--morph-fade-dur) var(--morph-close-ease),
    transform var(--morph-open-dur) var(--morph-close-ease),
    filter var(--morph-fade-dur) var(--morph-close-ease);
}
.t-morph[data-open="true"] .t-morph-menu {
  opacity: 1;
  transform: translateX(0) scale(1);
  filter: blur(0);
  pointer-events: auto;
}

@media (prefers-reduced-motion: reduce) {
  .t-morph, .t-morph-plus, .t-morph-menu { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p20")){let t=document.createElement("style");t.id="transitions-p20",t.textContent=eb,document.head.appendChild(t)}function Zs({children:t}){let e=(0,pn.useRef)(null),[a,l]=(0,pn.useState)(!1);return(0,pn.useEffect)(()=>{if(!a)return;let n=i=>{e.current&&!e.current.contains(i.target)&&l(!1)},u=i=>{i.key==="Escape"&&l(!1)};return document.addEventListener("click",n),document.addEventListener("keydown",u),()=>{document.removeEventListener("click",n),document.removeEventListener("keydown",u)}},[a]),(0,ol.jsxs)("div",{ref:e,className:"t-morph","data-open":a?"true":"false",children:[(0,ol.jsx)("div",{className:"t-morph-menu",role:"menu",children:t}),(0,ol.jsx)("button",{type:"button",className:"t-morph-plus","aria-expanded":a?"true":"false","aria-label":"Open menu",onClick:n=>{n.stopPropagation(),l(u=>!u)},children:(0,ol.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",children:(0,ol.jsx)("path",{d:"M10 4V16M4 10H16",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round"})})})]})}var Ou=T(H()),Ke=T(N()),ab=`
:root {
  --shake-distance: 6px;
  --shake-overshoot: 4px;
  --shake-dur-a: 80ms;
  --shake-dur-b: 60ms;
  --shake-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --revert-hold: 3000ms;
  --revert-dur: 280ms;
}

/* Border-color tween. Define your input's default / focused
   / error border-color in your own component CSS \u2014 this rule
   only owns the interpolation. Use a constant border-width
   across states so the tween never shifts inner content. */
.t-input {
  transition: border-color 150ms ease-out;
  will-change: transform;
}
.t-input.is-error {
  /* Error border auto-reverts on the hold timer, so the
     fade-out uses the slower revert duration (matches the
     message fade). */
  transition: border-color var(--revert-dur, 280ms) ease-out;
}

/* Error message reveal. Visibility is delayed by --revert-dur
   on hide so the message stays painted for the full opacity
   fade-out. Entering .is-error drops the delay to 0 so the
   message becomes visible immediately. */
.t-error-msg {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity    var(--revert-dur, 280ms) ease-out,
    visibility 0s linear var(--revert-dur, 280ms);
}
.t-input-wrap.is-error .t-error-msg {
  opacity: 1;
  visibility: visible;
  transition:
    opacity    var(--revert-dur, 280ms) ease-out,
    visibility 0s linear 0s;
}

/* Multi-segment keyframe with per-stop easing so each leg
   of the shake follows its own cubic-bezier independently.
   %-stops are cumulative durations as a fraction of the
   total (80, 60, 80, 60 = 280ms): 28.57%, 57.14%, 78.57%,
   100%. Recompute if any segment duration changes. */
.t-input.is-shaking {
  animation: t-input-shake calc(
      var(--shake-dur-a) * 2 + var(--shake-dur-b) * 2
    ) linear;
}
@keyframes t-input-shake {
  0%      { transform: translateX(0);                                 animation-timing-function: var(--shake-ease); }
  28.57%  { transform: translateX(var(--shake-distance));             animation-timing-function: var(--shake-ease); }
  57.14%  { transform: translateX(calc(var(--shake-distance) * -1)); animation-timing-function: var(--shake-ease); }
  78.57%  { transform: translateX(var(--shake-overshoot));            animation-timing-function: var(--shake-ease); }
  100%    { transform: translateX(0); }
}

@media (prefers-reduced-motion: reduce) {
  .t-input { animation: none !important; transform: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p12")){let t=document.createElement("style");t.id="transitions-p12",t.textContent=ab,document.head.appendChild(t)}function Ks({children:t,message:e,onCancel:a}){let l=(0,Ou.useRef)(null),n=(0,Ou.useRef)(null),[u,i]=(0,Ou.useState)(!1),c=()=>{if(!l.current)return;i(!0),l.current.classList.remove("is-shaking"),l.current.offsetWidth,l.current.classList.add("is-shaking"),n.current&&window.clearTimeout(n.current);let r=js("--shake-dur-a",80)*2+js("--shake-dur-b",60)*2,f=js("--revert-hold",3e3);n.current=window.setTimeout(()=>{i(!1),n.current=null},r+f)},o=()=>{n.current&&(window.clearTimeout(n.current),n.current=null),i(!1),a?.()};return(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("button",{type:"button",onClick:c,children:"Animate"}),(0,Ke.jsxs)("div",{className:"t-input-wrap"+(u?" is-error":""),children:[(0,Ke.jsx)("div",{ref:l,className:"t-input"+(u?" is-error":""),onInput:o,children:t}),(0,Ke.jsx)("p",{className:"t-error-msg",children:e})]})]})}function js(t,e){let a=getComputedStyle(document.documentElement).getPropertyValue(t).trim(),l=parseFloat(a);return Number.isFinite(l)?l:e}var $1=T(H()),hn=T(N()),lb=`
:root {
  --icon-swap-dur: 250ms;
  --icon-swap-blur: 2px;
  --icon-swap-start-scale: 0.25;
  --icon-swap-ease: ease-in-out;
}

.t-icon-swap {
  position: relative;
  display: inline-grid;
}
.t-icon-swap .t-icon {
  grid-area: 1 / 1;
  transition:
    opacity   var(--icon-swap-dur) var(--icon-swap-ease),
    filter    var(--icon-swap-dur) var(--icon-swap-ease),
    transform var(--icon-swap-dur) var(--icon-swap-ease);
  will-change: opacity, filter, transform;
}
.t-icon-swap[data-state="a"] .t-icon[data-icon="a"],
.t-icon-swap[data-state="b"] .t-icon[data-icon="b"] {
  opacity: 1;
  filter: blur(0);
  transform: scale(1);
}
.t-icon-swap[data-state="a"] .t-icon[data-icon="b"],
.t-icon-swap[data-state="b"] .t-icon[data-icon="a"] {
  opacity: 0;
  filter: blur(var(--icon-swap-blur));
  transform: scale(var(--icon-swap-start-scale));
}

@media (prefers-reduced-motion: reduce) {
  .t-icon-swap .t-icon { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p5")){let t=document.createElement("style");t.id="transitions-p5",t.textContent=lb,document.head.appendChild(t)}function ks({iconA:t,iconB:e}){let[a,l]=(0,$1.useState)("a");return(0,hn.jsx)("button",{type:"button","aria-label":a==="a"?"Show B":"Show A",onClick:()=>l(n=>n==="a"?"b":"a"),children:(0,hn.jsxs)("span",{className:"t-icon-swap","data-state":a,children:[(0,hn.jsx)("span",{className:"t-icon","data-icon":"a",children:t}),(0,hn.jsx)("span",{className:"t-icon","data-icon":"b",children:e})]})})}var ke=T(H()),Ca=T(N()),nb=`
:root {
  --clear-dur: 1000ms;
  --clear-out-dur: 400ms;
  --clear-in-dur: 400ms;
  --clear-out-fly: 12px;
  --clear-in-fly: 12px;
  --clear-out-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --clear-in-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --clear-blur: 2px;
  --glow-delay: 50ms;
  --glow-peak-at: 0.15;
  --glow-opacity: 0.42;
  --glow-spread: 1.5;
}

/* The wrap clips the glow to its rounded box. The hairline
   border is \`inset\` so it sits inside that clip \u2014 when the
   glow's mix-blend-mode darkens its area, the border
   underneath darkens with it. Bring your own width / height /
   border-radius / surface color. */
.t-clear {
  position: relative;
  overflow: hidden;
}
.t-clear-mirror,
.t-clear-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  pointer-events: none;
  white-space: nowrap;
  overflow: hidden;
  z-index: 2;
}
.t-clear-mirror { opacity: 0; }
.t-clear.has-value .t-clear-mirror,
.t-clear.is-clearing .t-clear-mirror { opacity: 1; }
/* Hide the input's own glyphs while the mirror owns them so
   the cleared text doesn't double-render with the fly-up. */
.t-clear.has-value > input,
.t-clear.is-clearing > input {
  -webkit-text-fill-color: transparent;
}
.t-clear.has-value .t-clear-placeholder { opacity: 0; }
/* The streak overlay: empty by default; JS writes a stack of
   \`radial-gradient(...)\` layers into background during a clear,
   then animates opacity. mix-blend-mode: multiply darkens the
   underlying input + hairline; flip to \`screen\` in dark mode
   so the same alpha values lighten instead of vanish. */
.t-clear-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  z-index: 3;
  mix-blend-mode: multiply;
}

/* The transitions live in JS (per-frame transform/opacity/
   filter writes), so this stylesheet only owns the resting
   state + the variables that JS reads. Read them with
   \`parseFloat(getComputedStyle(root).getPropertyValue(...))\`
   so live tweaks apply on the next clear without a reload. */

@media (prefers-reduced-motion: reduce) {
  .t-clear-glow { opacity: 0 !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p13")){let t=document.createElement("style");t.id="transitions-p13",t.textContent=nb,document.head.appendChild(t)}function Js({defaultValue:t="",placeholder:e=""}){let a=(0,ke.useRef)(null),l=(0,ke.useRef)(null),n=(0,ke.useRef)(null),u=(0,ke.useRef)(null),i=(0,ke.useRef)(null),c=(0,ke.useRef)(!1);return(0,ke.useEffect)(()=>{let r=a.current,f=l.current;if(!r||!f)return;let g=()=>{let s=f.value.length>0;r.classList.toggle("has-value",s),s&&n.current&&(n.current.textContent=f.value.replace(/ /g,"\xA0"))};return f.addEventListener("input",g),g(),()=>f.removeEventListener("input",g)},[]),(0,Ca.jsxs)("div",{ref:a,className:"t-clear",children:[(0,Ca.jsx)("input",{ref:l,type:"text",defaultValue:t,placeholder:e}),(0,Ca.jsx)("div",{ref:n,className:"t-clear-mirror","aria-hidden":"true"}),(0,Ca.jsx)("div",{ref:u,className:"t-clear-placeholder","aria-hidden":"true",children:e}),(0,Ca.jsx)("div",{ref:i,className:"t-clear-glow","aria-hidden":"true"}),(0,Ca.jsx)("button",{type:"button",className:"t-clear-btn","aria-label":"Clear",onPointerDown:r=>{document.activeElement===l.current&&r.preventDefault()},onMouseDown:r=>{document.activeElement===l.current&&r.preventDefault()},onClick:()=>{let r=a.current,f=l.current,g=n.current,s=u.current,m=i.current;if(!r||!f||!g||!s||!m||c.current||!f.value)return;c.current=!0;let y=document.activeElement===f;g.textContent=f.value.replace(/ /g,"\xA0");let S=tg(r,g.textContent),_=Oe("--glow-peak-at",.15),v=Oe("--glow-opacity",.42),d=Oe("--clear-dur",1e3),p=Oe("--clear-out-dur",400),h=Oe("--clear-in-dur",400),E=Oe("--clear-out-fly",12),D=Oe("--clear-in-fly",12),z=Oe("--clear-blur",2),x=Oe("--glow-delay",50),k=P1(I1("--clear-out-ease","cubic-bezier(0.22, 1, 0.36, 1)")),w=P1(I1("--clear-in-ease","cubic-bezier(0.22, 1, 0.36, 1)"));f.value="",r.classList.remove("has-value"),r.classList.add("is-clearing"),s.style.transform=`translateY(-${D}px)`,s.style.opacity="0.9",s.style.filter=`blur(${z}px)`,m.style.background=S,m.style.opacity="0";let se=performance.now(),Uu=pg=>{let zn=pg-se,hg=Math.min(1,zn/d),Dc=k(Math.min(1,zn/p));g.style.transform=`translateY(${(Dc*E).toFixed(1)}px)`,g.style.opacity=(1-Dc).toFixed(3),g.style.filter=`blur(${(Dc*z).toFixed(1)}px)`;let Cc=w(Math.min(1,zn/h));s.style.transform=`translateY(${(-D+Cc*D).toFixed(1)}px)`,s.style.opacity=(.9+Cc*.1).toFixed(3),s.style.filter=`blur(${(z-Cc*z).toFixed(1)}px)`;let Ef=0;if(zn>x){let Mc=Math.max(1,d-x),Rc=Math.min(1,(zn-x)/Mc);Ef=Rc<_?Rc/_:1-(Rc-_)/(1-_)}if(m.style.opacity=(Ef*v).toFixed(3),hg<1)requestAnimationFrame(Uu);else{r.classList.remove("is-clearing");for(let Mc of[g,s])Mc.style.cssText="";g.textContent="",m.style.opacity="0",m.style.background="",c.current=!1,y&&f.focus({preventScroll:!0})}};requestAnimationFrame(Uu)},children:"\xD7"})]})}function tg(t,e){let a=t.clientWidth||280,l=32,n=e.split(/(\s+)/),u=Oe("--glow-spread",1.5),i=tg._ctx||=(()=>{let g=document.createElement("canvas").getContext("2d");return g.font="400 13px Inter, sans-serif",g})(),o=document.documentElement.getAttribute("data-theme")==="dark"?"255,255,255":"0,0,0",r=[],f=0;for(let g of n){let s=i.measureText(g).width;if(g.trim()){let m=l+f+s/2,y=Math.max(s*.45,8)*u,S=[{dx:0,rw:y*.8,rh:7,a:.22},{dx:y*.45,rw:y*.55,rh:8,a:.18},{dx:-y*.4,rw:y*.65,rh:6,a:.16},{dx:y*.15,rw:y*.9,rh:5,a:.14}];for(let _ of S){let v=((m+_.dx)/a*100).toFixed(2);r.push(`radial-gradient(ellipse ${Math.max(_.rw,2).toFixed(1)}px ${_.rh}px at ${v}% 100%, rgba(${o},${_.a.toFixed(3)}), transparent)`)}}f+=s}return r.join(", ")}function Oe(t,e){let a=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(t));return Number.isFinite(a)?a:e}function I1(t,e){return getComputedStyle(document.documentElement).getPropertyValue(t).trim()||e}function P1(t){let e=t.match(/cubic-bezier\s*\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/i);if(!e)return S=>S;let[a,l,n,u]=[e[1],e[2],e[3],e[4]].map(parseFloat),i=3*a,c=3*(n-a)-i,o=1-i-c,r=3*l,f=3*(u-l)-r,g=1-r-f,s=S=>((o*S+c)*S+i)*S,m=S=>((g*S+f)*S+r)*S,y=S=>(3*o*S+2*c)*S+i;return S=>{if(S<=0)return 0;if(S>=1)return 1;let _=S;for(let v=0;v<8;v++){let d=s(_)-S;if(Math.abs(d)<1e-6)break;let p=y(_);if(p===0)break;_-=d/p}return m(_)}}var rl=T(N()),ub=`
:root {
  --learn-shift: 2px;
  --learn-spread: 8deg;
  --learn-in: 350ms;
  --learn-out: 350ms;
  --learn-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-learn-chevron {
  display: inline-flex;
  transform: translateX(0);
  transition: transform var(--learn-out) var(--learn-ease);
}
.t-learn-arm {
  transform-box: view-box;
  transform-origin: 10px 8px;
  vector-effect: non-scaling-stroke;
  transition: transform var(--learn-out) var(--learn-ease);
}
.t-learn:hover .t-learn-chevron { transform: translateX(var(--learn-shift)); transition-duration: var(--learn-in); }
.t-learn:hover .t-learn-arm { transition-duration: var(--learn-in); }
.t-learn:hover .t-learn-arm-top { transform: rotate(var(--learn-spread)); }
.t-learn:hover .t-learn-arm-bot { transform: rotate(calc(var(--learn-spread) * -1)); }

@media (prefers-reduced-motion: reduce) {
  .t-learn-chevron, .t-learn-arm { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p24")){let t=document.createElement("style");t.id="transitions-p24",t.textContent=ub,document.head.appendChild(t)}function Fs(){return(0,rl.jsxs)("button",{type:"button",className:"t-learn",children:["Learn more",(0,rl.jsx)("span",{className:"t-learn-chevron","aria-hidden":"true",children:(0,rl.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[(0,rl.jsx)("path",{className:"t-learn-arm t-learn-arm-top",d:"M6 4L10 8",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,rl.jsx)("path",{className:"t-learn-arm t-learn-arm-bot",d:"M10 8L6 12",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})})]})}var Tc=T(H()),Ma=T(N()),ib=`
:root {
  --like-color: #f40051;
  --like-fill: 150ms;
  --like-pop: 350ms;
  --like-pop-ease: cubic-bezier(0.34, 1.96, 0.64, 1);
  --like-particle-dur: 600ms;
  --like-particle-dist: 20px;
  --like-particle-size: 2.5px;
  --like-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-like-heart { color: currentColor; transition: color var(--like-fill) var(--like-ease); }
.t-like-heart path {
  fill: transparent; stroke: currentColor;
  transition: fill var(--like-fill) var(--like-ease), stroke var(--like-fill) var(--like-ease);
}
.t-like[data-liked="true"] .t-like-heart { color: var(--like-color); }
.t-like[data-liked="true"] .t-like-heart path { fill: currentColor; }
/* Pop scale lives on an HTML wrapper, never the <svg> itself:
   transforming an inline SVG makes Chromium rasterise it at 1\xD7
   (pixelated on hi-DPI). Wrapping keeps the vector crisp. */
.t-like[data-liked="true"] .t-like-icon { animation: t-like-pop var(--like-pop) var(--like-pop-ease); }
@keyframes t-like-pop { 0% { transform: scale(1); } 30% { transform: scale(0.82); } 100% { transform: scale(1); } }

/* Particle burst \u2014 8 dots flung along per-particle vectors. */
.t-like-particles { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; color: var(--like-color); }
.t-like-particles i {
  position: absolute;
  left: calc(var(--like-particle-size) * var(--psize, 1) / -2);
  top: calc(var(--like-particle-size) * var(--psize, 1) / -2);
  width: calc(var(--like-particle-size) * var(--psize, 1));
  height: calc(var(--like-particle-size) * var(--psize, 1));
  border-radius: 50%; background: currentColor; opacity: 0;
}
@keyframes t-like-burst {
  0%   { opacity: 0; transform: translate(0, 0) scale(0.4); }
  20%  { opacity: 1; transform: translate(calc(var(--px) * 0.25), calc(var(--py) * 0.25)) scale(1); }
  100% { opacity: 0; transform: translate(var(--px), var(--py)) scale(var(--p-end-scale, 0.6)); }
}
.t-like.is-bursting .t-like-particles i {
  animation: t-like-burst var(--pdur, var(--like-particle-dur)) ease-out var(--pdelay, 0ms) forwards;
}

@media (prefers-reduced-motion: reduce) {
  .t-like-icon, .t-like-particles i { animation: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p23")){let t=document.createElement("style");t.id="transitions-p23",t.textContent=ib,document.head.appendChild(t)}var cb=20;function Ws(){let[t,e]=(0,Tc.useState)(!1),a=(0,Tc.useRef)(null);function l(){let u=a.current.querySelectorAll(".t-like-particles i");u.forEach((i,c)=>{let o=360/u.length*c+(Math.random()*2-1)*16,r=cb*(.68+Math.random()*.5),f=o*Math.PI/180,g=i.style;g.setProperty("--px",`${(Math.cos(f)*r).toFixed(2)}px`),g.setProperty("--py",`${(Math.sin(f)*r).toFixed(2)}px`),g.setProperty("--pdur",`calc(var(--like-particle-dur) * ${(.78+Math.random()*.44).toFixed(3)})`),g.setProperty("--pdelay",`${Math.round(Math.random()*70)}ms`),g.setProperty("--p-end-scale",(.35+Math.random()*.4).toFixed(2)),g.setProperty("--psize",(.6+Math.random()*.8).toFixed(2))})}function n(){let u=a.current;if(t){e(!1),u.classList.remove("is-bursting");return}e(!0),u.classList.remove("is-bursting"),l(),u.offsetWidth,u.classList.add("is-bursting")}return(0,Ma.jsxs)("button",{ref:a,type:"button",className:"t-like","data-liked":t?"true":"false","aria-pressed":t,onClick:n,children:[(0,Ma.jsx)("span",{className:"t-like-icon",children:(0,Ma.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:(0,Ma.jsx)("path",{d:"M7.99511 3.42388C6.66221 1.8656 4.4395 1.44643 2.76947 2.87334C1.09944 4.30026 0.86432 6.68598 2.17581 8.3736C3.26622 9.77674 6.56619 12.7361 7.64774 13.6939C7.76874 13.801 7.82925 13.8546 7.89982 13.8757C7.96141 13.8941 8.02881 13.8941 8.0904 13.8757C8.16097 13.8546 8.22147 13.801 8.34248 13.6939C9.42403 12.7361 12.724 9.77674 13.8144 8.3736C15.1259 6.68598 14.9195 4.28525 13.2207 2.87334C11.522 1.46144 9.32801 1.8656 7.99511 3.42388Z",className:"t-like-heart-path",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})}),(0,Ma.jsx)("span",{className:"t-like-particles","aria-hidden":"true",children:Array.from({length:8},(u,i)=>(0,Ma.jsx)("i",{},i))}),"Like"]})}var sl=T(H()),yn=T(N()),ob=`
:root {
  --mslider-snap: 380ms;
  --mslider-grab: 180ms;
  --mslider-grab-scale: 1.06;
  --mslider-h: 32px;
  --mslider-thumb: 32px;
  --mslider-inset: 0px;
  --mslider-track: #e8e8ea;
  --mslider-fill: #17181c;
  --mslider-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --mslider-snap-ease: cubic-bezier(0.34, 1.45, 0.64, 1);
}

.t-mslider {
  position: relative;
  height: var(--mslider-h);
  touch-action: none;
  cursor: grab;
}
.t-mslider:active { cursor: grabbing; }
.t-mslider-track {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--mslider-track);
  overflow: hidden;
}
/* The fill is a full-width layer the clip path eats into, so the
   rounded cap survives: animating width would squash it. Only the
   outer end is rounded, because the cut end sits under the thumb and
   a radius there shows as a notch when the thumb moves off it. */
.t-mslider-fill,
.t-mslider-dots--on {
  position: absolute;
  inset: 0;
  clip-path: inset(0 var(--cut, 50%) 0 0 round 999px 0 0 999px);
}
.t-mslider-fill { background: var(--mslider-fill); }
.t-mslider-thumb {
  position: absolute;
  top: 50%;
  left: var(--mslider-inset);
  width: var(--mslider-thumb);
  height: var(--mslider-thumb);
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12), 0 3px 8px rgba(0, 0, 0, 0.13);
  transform: translate(var(--x, 0px), -50%) scale(1);
  transition: transform var(--mslider-grab) var(--mslider-ease);
}
/* Held: no transition anywhere, or the thumb lags the finger. */
.t-mslider.is-grabbed .t-mslider-thumb {
  transform: translate(var(--x, 0px), -50%) scale(var(--mslider-grab-scale));
  transition: none;
}
.t-mslider.is-grabbed .t-mslider-fill,
.t-mslider.is-grabbed .t-mslider-dots--on { transition: none; }
/* Released: thumb and fill run the same spring to the stop. */
.t-mslider.is-snapping .t-mslider-thumb {
  transition: transform var(--mslider-snap) var(--mslider-snap-ease);
}
.t-mslider.is-snapping .t-mslider-fill,
.t-mslider.is-snapping .t-mslider-dots--on {
  transition: clip-path var(--mslider-snap) var(--mslider-snap-ease);
}
.t-mslider.is-min .t-mslider-fill,
.t-mslider.is-min .t-mslider-dots--on {
  clip-path: inset(0 100% 0 0 round 999px 0 0 999px);
}

@media (prefers-reduced-motion: reduce) {
  .t-mslider-thumb,
  .t-mslider-fill,
  .t-mslider-dots--on { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p38")){let t=document.createElement("style");t.id="transitions-p38",t.textContent=ob,document.head.appendChild(t)}var rb=["Off","Low","Medium","High","Max"];function $s({stops:t=rb,defaultIndex:e=2}){let a=(0,sl.useRef)(null),[l,n]=(0,sl.useState)(e),u=(0,sl.useRef)(!1),i=t.length-1,c=y=>parseFloat(getComputedStyle(a.current).getPropertyValue(y))||0,o=()=>a.current.getBoundingClientRect().width-c("--mslider-thumb")-c("--mslider-inset")*2,r=y=>{let S=a.current,_=S.getBoundingClientRect().width,v=o()*y,d=c("--mslider-inset")+v+c("--mslider-thumb")/2;S.style.setProperty("--x",v.toFixed(2)+"px"),S.style.setProperty("--cut",(100-d/_*100).toFixed(2)+"%"),S.classList.toggle("is-min",y<=5e-4)},f=y=>{let S=a.current.getBoundingClientRect(),_=y.clientX-S.left-c("--mslider-inset")-c("--mslider-thumb")/2;return Math.max(0,Math.min(1,_/o()))};(0,sl.useEffect)(()=>{r(l/i)},[l,i]);let g=y=>{u.current=!0;try{a.current.setPointerCapture(y.pointerId)}catch{}a.current.classList.remove("is-snapping"),a.current.classList.add("is-grabbed"),r(f(y))},s=y=>{u.current&&r(f(y))},m=y=>{if(!u.current)return;u.current=!1,a.current.classList.remove("is-grabbed"),a.current.classList.add("is-snapping"),n(Math.round(f(y)*i));let S=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--mslider-snap"))||380;window.setTimeout(()=>a.current?.classList.remove("is-snapping"),S+40)};return(0,yn.jsxs)("div",{className:"t-mslider",ref:a,role:"slider",tabIndex:0,"aria-valuemin":1,"aria-valuemax":t.length,"aria-valuenow":l+1,"aria-valuetext":t[l],onPointerDown:g,onPointerMove:s,onPointerUp:m,onPointerCancel:m,children:[(0,yn.jsx)("div",{className:"t-mslider-track",children:(0,yn.jsx)("span",{className:"t-mslider-fill"})}),(0,yn.jsx)("span",{className:"t-mslider-thumb"})]})}var Ec=T(H()),Je=T(N()),sb=`
:root {
  --dropdown-open-dur: 250ms;
  --dropdown-close-dur: 150ms;
  --dropdown-pre-scale: 0.97;
  --dropdown-closing-scale: 0.99;
  --dropdown-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-dropdown {
  transform-origin: top left;
  transform: scale(var(--dropdown-pre-scale));
  opacity: 0;
  pointer-events: none;
  transition:
    transform var(--dropdown-open-dur) var(--dropdown-ease),
    opacity   var(--dropdown-open-dur) var(--dropdown-ease);
  will-change: transform, opacity;
}
.t-dropdown[data-origin="top-right"]     { transform-origin: top right; }
.t-dropdown[data-origin="top-center"]    { transform-origin: top center; }
.t-dropdown[data-origin="bottom-left"]   { transform-origin: bottom left; }
.t-dropdown[data-origin="bottom-center"] { transform-origin: bottom center; }
.t-dropdown[data-origin="bottom-right"]  { transform-origin: bottom right; }

.t-dropdown.is-open {
  transform: scale(1);
  opacity: 1;
  pointer-events: auto;
}
.t-dropdown.is-closing {
  transform: scale(var(--dropdown-closing-scale));
  opacity: 0;
  pointer-events: none;
  transition:
    transform var(--dropdown-close-dur) var(--dropdown-ease),
    opacity   var(--dropdown-close-dur) var(--dropdown-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-dropdown { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p2")){let t=document.createElement("style");t.id="transitions-p2",t.textContent=sb,document.head.appendChild(t)}function Is(){let[t,e]=(0,Ec.useState)("closed");return(0,Ec.useEffect)(()=>{if(t!=="closing")return;let l=fb("--dropdown-close-dur",200),n=window.setTimeout(()=>e("closed"),l);return()=>window.clearTimeout(n)},[t]),(0,Je.jsxs)(Je.Fragment,{children:[(0,Je.jsx)("button",{type:"button",onClick:()=>e(l=>l==="open"?"closing":"open"),children:"Toggle menu"}),(0,Je.jsxs)("div",{role:"menu","data-origin":"top-center",className:"t-dropdown"+(t==="open"?" is-open":"")+(t==="closing"?" is-closing":""),children:[(0,Je.jsx)("button",{type:"button",role:"menuitem",children:"Item 1"}),(0,Je.jsx)("button",{type:"button",role:"menuitem",children:"Item 2"})]})]})}function fb(t,e){let a=getComputedStyle(document.documentElement).getPropertyValue(t).trim(),l=parseFloat(a);return Number.isFinite(l)?l:e}var zc=T(H()),Ra=T(N()),db=`
:root {
  --modal-open-dur: 250ms;
  --modal-close-dur: 150ms;
  --modal-scale: 0.96;
  --modal-scale-close: 0.96;
  --modal-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-modal {
  transform-origin: center;
  transform: scale(var(--modal-scale));
  opacity: 0;
  pointer-events: none;
  transition:
    transform var(--modal-open-dur) var(--modal-ease),
    opacity   var(--modal-open-dur) var(--modal-ease);
  will-change: transform, opacity;
}
.t-modal.is-open {
  transform: scale(1);
  opacity: 1;
  pointer-events: auto;
}
.t-modal.is-closing {
  transform: scale(var(--modal-scale-close));
  opacity: 0;
  pointer-events: none;
  transition:
    transform var(--modal-close-dur) var(--modal-ease),
    opacity   var(--modal-close-dur) var(--modal-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-modal { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p7")){let t=document.createElement("style");t.id="transitions-p7",t.textContent=db,document.head.appendChild(t)}function Ps({children:t}){let[e,a]=(0,zc.useState)("closed");(0,zc.useEffect)(()=>{if(e!=="closing")return;let u=mb("--modal-close-dur",150),i=window.setTimeout(()=>a("closed"),u);return()=>window.clearTimeout(i)},[e]);let l=()=>a("open"),n=()=>a("closing");return(0,Ra.jsxs)(Ra.Fragment,{children:[(0,Ra.jsx)("button",{type:"button",onClick:l,children:"Open modal"}),e!=="closed"&&(0,Ra.jsxs)("div",{role:"dialog","aria-modal":"true",className:"t-modal"+(e==="open"?" is-open":"")+(e==="closing"?" is-closing":""),children:[t,(0,Ra.jsx)("button",{type:"button",onClick:n,children:"Close"})]})]})}function mb(t,e){let a=getComputedStyle(document.documentElement).getPropertyValue(t).trim(),l=parseFloat(a);return Number.isFinite(l)?l:e}var eg=T(H()),Au=T(N()),vb=`
:root {
  --badge-slide-dur: 260ms;
  --badge-pop-dur: 500ms;
  --badge-pop-close-dur: 180ms;
  --badge-fade-dur: 400ms;
  --badge-fade-close-dur: 180ms;
  --badge-blur: 2px;
  --badge-offset-x: -8.2px;
  --badge-offset-y: 12.4px;
  --badge-slide-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --badge-pop-ease: cubic-bezier(0.34, 1.36, 0.64, 1);
  --badge-close-ease: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes t-badge-slide-in {
  from { transform: translate(var(--badge-offset-x), var(--badge-offset-y)); }
  to   { transform: translate(0, 0); }
}

/* .t-badge is the absolutely-positioned wrapper for the dot.
   Adjust top/right (or left/bottom) to anchor it on your trigger. */
.t-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  pointer-events: none;
  will-change: transform;
}
.t-badge[data-open="true"] {
  animation: t-badge-slide-in var(--badge-slide-dur) var(--badge-slide-ease);
}

.t-badge-dot {
  display: block;
  transform-origin: center;
  transform: scale(1);
  opacity: 1;
  filter: blur(0);
  transition:
    transform var(--badge-pop-dur)  var(--badge-pop-ease),
    opacity   var(--badge-fade-dur) var(--badge-pop-ease),
    filter    var(--badge-pop-dur)  var(--badge-pop-ease);
  will-change: transform, opacity, filter;
}
.t-badge[data-open="false"] .t-badge-dot {
  transform: scale(0);
  opacity: 0;
  filter: blur(var(--badge-blur));
  transition:
    transform var(--badge-pop-close-dur)  var(--badge-close-ease),
    opacity   var(--badge-fade-close-dur) var(--badge-close-ease),
    filter    var(--badge-pop-close-dur)  var(--badge-close-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-badge, .t-badge-dot { animation: none !important; transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p1")){let t=document.createElement("style");t.id="transitions-p1",t.textContent=vb,document.head.appendChild(t)}function tf({children:t}){let[e,a]=(0,eg.useState)(!0);return(0,Au.jsxs)("button",{type:"button",style:{position:"relative"},onClick:()=>a(l=>!l),children:[t,(0,Au.jsx)("span",{className:"t-badge","data-open":e,children:(0,Au.jsx)("span",{className:"t-badge-dot",children:"1"})})]})}var bn=T(H()),re=T(N()),gb=`
:root {
  --digit-dur: 600ms;
  --digit-exit-dur: 155ms;
  --digit-enter-delay: 50ms;
  --digit-stagger: 40ms;
  --digit-distance: 0.52em;
  --digit-exit-distance: 0.52em;
  --digit-blur: max(0.067em, 0.171em - 2.1px);
  --digit-lift: 0.125em;
  --digit-start-scale: 0.7;
  --digit-peak: 1.03;
}

.t-digit-group { display: inline-flex; align-items: baseline; }
.t-digit-slot { position: relative; display: inline-block; }
.t-digit-old { position: absolute; inset: 0; text-align: center; pointer-events: none; }
.t-digit { display: inline-block; will-change: transform, opacity, filter; }
.t-digit-group.is-animating .t-digit {
  animation: t-digit-in var(--digit-dur) linear both;
  animation-delay: calc(var(--digit-stagger) * var(--digit-i, 0) + var(--digit-enter-delay));
}
.t-digit-group.is-animating .t-digit-old {
  animation: t-digit-out var(--digit-exit-dur) linear both;
  animation-delay: calc(var(--digit-stagger) * var(--digit-i, 0));
}
.t-digit-group.is-animating [data-stagger="1"] { --digit-i: 1; }
.t-digit-group.is-animating [data-stagger="2"] { --digit-i: 2; }
/* Digits that did not change (the leading ones the old and new number
   share) stay still; only the digits that changed swap. */
.t-digit-group.is-animating .t-digit[data-same] { animation: none; }

@keyframes t-digit-in {
  0% { transform: translateY(calc(var(--digit-distance) * 1 + var(--digit-lift) * 0)) scale(var(--digit-start-scale)); opacity: 0; filter: blur(calc(var(--digit-blur) * 1)); }
  5% { transform: translateY(calc(var(--digit-distance) * 0.941 + var(--digit-lift) * 0.216)) scale(var(--digit-start-scale)); opacity: 0.059; filter: blur(calc(var(--digit-blur) * 1)); }
  10% { transform: translateY(calc(var(--digit-distance) * 0.755 + var(--digit-lift) * 0.648)) scale(var(--digit-start-scale)); opacity: 0.245; filter: blur(calc(var(--digit-blur) * 1)); }
  15% { transform: translateY(calc(var(--digit-distance) * 0.475 + var(--digit-lift) * 0.972)) scale(var(--digit-start-scale)); opacity: 0.525; filter: blur(calc(var(--digit-blur) * 1)); }
  20% { transform: translateY(calc(var(--digit-distance) * 0.206 + var(--digit-lift) * 0.792)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.792)); opacity: 0.794; filter: blur(calc(var(--digit-blur) * 0.9)); }
  25% { transform: translateY(calc(var(--digit-distance) * 0.041 + var(--digit-lift) * 0.392)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.392)); opacity: 0.959; filter: blur(calc(var(--digit-blur) * 0.75)); }
  30% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.033)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.033)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.6)); }
  35% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.194)) scale(calc(1 + (var(--digit-peak) - 1) * 0.711)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.45)); }
  40% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.272)) scale(calc(1 + (var(--digit-peak) - 1) * 0.997)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.3)); }
  45% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.238)) scale(calc(1 + (var(--digit-peak) - 1) * 0.87)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.15)); }
  50% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.146)) scale(calc(1 + (var(--digit-peak) - 1) * 0.535)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  55% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.05)) scale(calc(1 + (var(--digit-peak) - 1) * 0.183)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  60% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.019)) scale(calc(1 + (var(--digit-peak) - 1) * -0.069)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  65% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.05)) scale(calc(1 + (var(--digit-peak) - 1) * -0.185)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  70% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.051)) scale(calc(1 + (var(--digit-peak) - 1) * -0.187)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  75% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.035)) scale(calc(1 + (var(--digit-peak) - 1) * -0.128)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  80% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.016)) scale(calc(1 + (var(--digit-peak) - 1) * -0.057)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  85% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.002)) scale(calc(1 + (var(--digit-peak) - 1) * -0.007)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  90% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.004)) scale(calc(1 + (var(--digit-peak) - 1) * 0.013)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  95% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.003)) scale(calc(1 + (var(--digit-peak) - 1) * 0.011)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  100% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0)) scale(1); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
}
@keyframes t-digit-out {
  0% { transform: translateY(calc(var(--digit-exit-distance) * 0)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }
  10% { transform: translateY(calc(var(--digit-exit-distance) * -0.009)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.009)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.009)); }
  20% { transform: translateY(calc(var(--digit-exit-distance) * -0.042)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.042)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.042)); }
  30% { transform: translateY(calc(var(--digit-exit-distance) * -0.112)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.112)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.112)); }
  40% { transform: translateY(calc(var(--digit-exit-distance) * -0.252)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.252)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.252)); }
  50% { transform: translateY(calc(var(--digit-exit-distance) * -0.5)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.5)); opacity: 0.833; filter: blur(calc(var(--digit-blur) * 0.5)); }
  60% { transform: translateY(calc(var(--digit-exit-distance) * -0.748)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.748)); opacity: 0.42; filter: blur(calc(var(--digit-blur) * 0.748)); }
  70% { transform: translateY(calc(var(--digit-exit-distance) * -0.888)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.888)); opacity: 0.187; filter: blur(calc(var(--digit-blur) * 0.888)); }
  80% { transform: translateY(calc(var(--digit-exit-distance) * -0.958)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.958)); opacity: 0.069; filter: blur(calc(var(--digit-blur) * 0.958)); }
  90% { transform: translateY(calc(var(--digit-exit-distance) * -0.991)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.991)); opacity: 0.015; filter: blur(calc(var(--digit-blur) * 0.991)); }
  100% { transform: translateY(calc(var(--digit-exit-distance) * -1)) scale(calc(1 + (var(--digit-start-scale) - 1) * 1)); opacity: 0; filter: blur(calc(var(--digit-blur) * 1)); }
}

@media (prefers-reduced-motion: reduce) {
  .t-digit-group .t-digit { animation: none !important; }
  .t-digit-group .t-digit-old { display: none; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p9")){let t=document.createElement("style");t.id="transitions-p9",t.textContent=gb,document.head.appendChild(t)}function ef({initial:t="65.78"}){let[e,a]=(0,bn.useState)(t),l=(0,bn.useRef)(e),n=l.current;(0,bn.useEffect)(()=>{l.current=e},[e]);let u=0;for(;u<n.length&&u<e.length&&n[u]===e[u];)u++;return(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)("button",{type:"button",onClick:()=>{let c=Math.floor(Math.random()*90)+10,o=String(Math.floor(Math.random()*100)).padStart(2,"0");a(c+"."+o)},children:"Animate"}),(0,re.jsx)("span",{className:"t-digit-group"+(n!==e?" is-animating":""),children:e.split("").map((c,o)=>{if(o<u||!/\d/.test(c))return(0,re.jsx)("span",{className:"t-digit","data-same":"",children:c},o);let r=e.length-1-o,f=n[n.length-(e.length-o)];return(0,re.jsxs)("span",{className:"t-digit-slot","data-stagger":r===1?"1":r===0?"2":void 0,children:[f&&/\d/.test(f)&&(0,re.jsx)("span",{className:"t-digit-old","aria-hidden":"true",children:f}),(0,re.jsx)("span",{className:"t-digit",children:c})]},o)})},e)]})}var Sn=T(H()),Ae=T(N()),pb=`
:root {
  --subtle-dur: 455ms;
  --subtle-distance: 0.14em;
  --subtle-blur: 0.042em;
  --subtle-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-subtle-number {
  display: inline-flex;
  align-items: baseline;
  font-variant-numeric: tabular-nums;
}
.t-subtle-slot { position: relative; display: inline-block; }
.t-subtle-new { display: inline-block; }
.t-subtle-old { position: absolute; inset: 0; text-align: center; pointer-events: none; }
.t-subtle-number.is-animating .t-subtle-new {
  animation: t-subtle-in var(--subtle-dur) var(--subtle-ease) both;
}
.t-subtle-number.is-animating .t-subtle-old {
  animation: t-subtle-out var(--subtle-dur) var(--subtle-ease) both;
}
@keyframes t-subtle-in {
  from {
    transform: translateY(calc(var(--subtle-distance) * var(--subtle-dir, 1)));
    opacity: 0;
    filter: blur(var(--subtle-blur));
  }
}
@keyframes t-subtle-out {
  to {
    transform: translateY(calc(var(--subtle-distance) * var(--subtle-dir, 1) * -1));
    opacity: 0;
    filter: blur(var(--subtle-blur));
  }
}

@media (prefers-reduced-motion: reduce) {
  .t-subtle-number .t-subtle-new { animation: none !important; }
  .t-subtle-number .t-subtle-old { display: none; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p35")){let t=document.createElement("style");t.id="transitions-p35",t.textContent=pb,document.head.appendChild(t)}var ag=t=>t.toLocaleString("en-US");function af({initial:t=1284}){let[e,a]=(0,Sn.useState)(t),l=(0,Sn.useRef)(e),n=l.current;(0,Sn.useEffect)(()=>{l.current=e},[e]);let u=ag(n),i=ag(e),c=u.length===i.length;return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)("button",{type:"button",onClick:()=>{let r=0;for(;r===0;)r=Math.floor(Math.random()*81)-40;a(f=>f+r)},children:"Animate"}),(0,Ae.jsx)("span",{className:"t-subtle-number"+(n!==e?" is-animating":""),style:{"--subtle-dir":e>=n?1:-1},"aria-label":i,children:i.split("").map((r,f)=>c&&u[f]===r?r:(0,Ae.jsxs)("span",{className:"t-subtle-slot",children:[c&&(0,Ae.jsx)("span",{className:"t-subtle-old","aria-hidden":"true",children:u[f]}),(0,Ae.jsx)("span",{className:"t-subtle-new",children:r})]},f))},e)]})}var lg=T(H()),Fe=T(N()),hb=`
:root {
  --page-slide-dur: 250ms;
  --page-fade-dur: 250ms;
  --page-slide-distance: 8px;
  --page-blur: 3px;
  --page-stagger: 0ms;
  --page-exit-enabled: 1;
  --page-slide-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --page-fade-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-page-slide {
  position: relative;
}
.t-page-slide .t-page[data-page-id="1"] {
  --t-page-from-x: calc(var(--page-slide-distance) * -1);
}
.t-page-slide .t-page[data-page-id="2"] {
  --t-page-from-x: var(--page-slide-distance);
}
.t-page-slide .t-page {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  transform: translateX(calc(var(--t-page-from-x, 0px) * var(--page-exit-enabled)));
  filter: blur(calc(var(--page-blur) * var(--page-exit-enabled)));
  transition:
    opacity   var(--page-fade-dur)  var(--page-fade-ease),
    transform var(--page-slide-dur) var(--page-slide-ease),
    filter    var(--page-slide-dur) var(--page-slide-ease);
  will-change: opacity, transform, filter;
}
.t-page-slide[data-page="1"] .t-page[data-page-id="1"],
.t-page-slide[data-page="2"] .t-page[data-page-id="2"] {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(0);
  filter: blur(0);
  transition-delay: var(--page-stagger);
}

@media (prefers-reduced-motion: reduce) {
  .t-page-slide .t-page { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p8")){let t=document.createElement("style");t.id="transitions-p8",t.textContent=hb,document.head.appendChild(t)}function lf(){let[t,e]=(0,lg.useState)(1);return(0,Fe.jsxs)("div",{className:"t-page-slide","data-page":t,children:[(0,Fe.jsxs)("section",{className:"t-page","data-page-id":"1",children:[(0,Fe.jsx)("h2",{children:"Page 1"}),(0,Fe.jsx)("button",{type:"button",onClick:()=>e(2),children:"Next"})]}),(0,Fe.jsxs)("section",{className:"t-page","data-page-id":"2",children:[(0,Fe.jsx)("h2",{children:"Page 2"}),(0,Fe.jsx)("button",{type:"button",onClick:()=>e(1),children:"Back"})]})]})}var ng=T(H()),Ua=T(N()),yb=`
:root {
  --panel-open-dur: 400ms;
  --panel-close-dur: 350ms;
  --panel-translate-y: calc(187px * 0.5);
  --panel-blur: 2px;
  --panel-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-panel-slide {
  transform: translateY(var(--panel-translate-y));
  opacity: 0;
  filter: blur(var(--panel-blur));
  pointer-events: none;
  transition:
    transform var(--panel-close-dur) var(--panel-ease),
    opacity   var(--panel-close-dur) var(--panel-ease),
    filter    var(--panel-close-dur) var(--panel-ease);
  will-change: transform, opacity, filter;
}
.t-panel-slide[data-open="true"] {
  transform: translateY(0);
  opacity: 1;
  filter: blur(0);
  pointer-events: auto;
  transition:
    transform var(--panel-open-dur) var(--panel-ease),
    opacity   var(--panel-open-dur) var(--panel-ease),
    filter    var(--panel-open-dur) var(--panel-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-panel-slide { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p3")){let t=document.createElement("style");t.id="transitions-p3",t.textContent=yb,document.head.appendChild(t)}function nf({children:t}){let[e,a]=(0,ng.useState)(!1);return(0,Ua.jsxs)(Ua.Fragment,{children:[(0,Ua.jsxs)("button",{type:"button",onClick:()=>a(l=>!l),children:[e?"Hide":"Show"," panel"]}),(0,Ua.jsx)("div",{style:{overflow:"hidden"},children:(0,Ua.jsx)("div",{className:"t-panel-slide","data-open":e,children:t})})]})}var ug=T(N()),bb=`
:root {
  --shimmer-dur: 2000ms;
  --shimmer-base: #7c7c7c;
  --shimmer-highlight: #0d0d0d;
  --shimmer-band: 400%;
  --shimmer-ease: linear;
}

/* Two-layer construction:
   1. The base text renders normally in --shimmer-base.
   2. ::before duplicates it via content: attr(data-text),
      paints a transparent \u2192 highlight \u2192 transparent gradient
      onto it, and clips that gradient to the glyphs via
      background-clip: text. Animating background-position
      sweeps the band across the text. */
.t-shimmer {
  position: relative;
  display: inline-block;
  color: var(--shimmer-base);
}
.t-shimmer::before {
  content: attr(data-text);
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(
    90deg,
    transparent          0%,
    transparent         40%,
    var(--shimmer-highlight) 50%,
    transparent         60%,
    transparent        100%
  );
  background-size: var(--shimmer-band) 100%;
  background-repeat: no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: t-shimmer var(--shimmer-dur) var(--shimmer-ease) infinite;
}
@keyframes t-shimmer {
  0%   { background-position: 100% 0; }
  100% { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .t-shimmer::before { animation: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p15")){let t=document.createElement("style");t.id="transitions-p15",t.textContent=bb,document.head.appendChild(t)}function uf({children:t}){return(0,ug.jsx)("span",{className:"t-shimmer","data-text":t,children:t})}var Tn=T(H()),We=T(N()),Sb=`
:root {
  --pulse-dur: 1000ms;
  --pulse-count: 1;
  --pulse-min: 0.5;
  --reveal-dur: 400ms;
  --reveal-blur: 2px;
  --reveal-ease: ease-in-out;
}

/* The wrap stacks two layers on the same coordinates. The
   skeleton owns the cold pulse + the fade-out side of the
   reveal; the content owns the fade-in side. They share the
   same duration / ease so the swap reads as one motion. */
.t-skel { position: relative; }
.t-skel-skeleton,
.t-skel-content {
  position: absolute;
  inset: 0;
}

.t-skel-skeleton {
  z-index: 1;
  opacity: 1;
  filter: blur(0);
  transition:
    opacity var(--reveal-dur) var(--reveal-ease),
    filter  var(--reveal-dur) var(--reveal-ease);
}
.t-skel-content {
  z-index: 2;
  opacity: 0;
  filter: blur(var(--reveal-blur));
  transition:
    opacity var(--reveal-dur) var(--reveal-ease),
    filter  var(--reveal-dur) var(--reveal-ease);
}
.t-skel.is-revealed .t-skel-skeleton {
  opacity: 0;
  filter: blur(var(--reveal-blur));
}
.t-skel.is-revealed .t-skel-content {
  opacity: 1;
  filter: blur(0);
}
/* Snap-back when replaying: kill transitions so the reverse
   (revealed \u2192 skeleton) is instant. Drop \`.is-resetting\`
   after a forced reflow and the next reveal animates again. */
.t-skel.is-resetting .t-skel-skeleton,
.t-skel.is-resetting .t-skel-content {
  transition: none !important;
}

/* Pulse: place the animation on the bar/avatar children, not
   on the skeleton itself, so the skeleton's opacity / filter
   stay free for the cross-fade transition above. */
.t-skel-skeleton.is-pulsing > * {
  animation: t-skel-pulse var(--pulse-dur) ease-in-out var(--pulse-count);
}
@keyframes t-skel-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: var(--pulse-min); }
}

@media (prefers-reduced-motion: reduce) {
  .t-skel-skeleton, .t-skel-content {
    transition: none !important;
  }
  .t-skel-skeleton.is-pulsing > * { animation: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p14")){let t=document.createElement("style");t.id="transitions-p14",t.textContent=Sb,document.head.appendChild(t)}function cf({skeleton:t,children:e}){let a=(0,Tn.useRef)(null),l=(0,Tn.useRef)(null),n=(0,Tn.useRef)(null),[u,i]=(0,Tn.useState)(!1);return(0,We.jsxs)(We.Fragment,{children:[(0,We.jsx)("button",{type:"button",onClick:()=>{let o=a.current,r=l.current;if(!o||!r)return;n.current&&window.clearTimeout(n.current),o.classList.add("is-resetting"),i(!1),r.classList.remove("is-pulsing"),r.offsetWidth,o.classList.remove("is-resetting"),r.classList.add("is-pulsing");let f=Tb("--pulse-dur",1e3),g=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--pulse-count"))||1;n.current=window.setTimeout(()=>{i(!0),n.current=null},f*g)},children:"Animate"}),(0,We.jsxs)("div",{ref:a,className:"t-skel"+(u?" is-revealed":""),children:[(0,We.jsx)("div",{ref:l,className:"t-skel-skeleton is-pulsing","aria-hidden":"true",children:t}),(0,We.jsx)("div",{className:"t-skel-content",children:e})]})]})}function Tb(t,e){let a=getComputedStyle(document.documentElement).getPropertyValue(t).trim(),l=parseFloat(a);return Number.isFinite(l)?l:e}var fl=T(H()),dl=T(N()),Eb=`
:root {
  --reel-step-dur: 130ms;
  --reel-stagger: 90ms;
  --reel-ease: cubic-bezier(0.35, -0.02, 0.43, 1);
  --reel-cell: 1.2em;
  --reel-side-scale: 0.7;
  --reel-side-offset: 0.52em;
  --reel-side-blur: max(0.067em, 0.171em - 2.1px);
  --reel-side-opacity: 0.17;
  --reel-center-scale: 0.9;
  --reel-center-blur: 0.042em;
  --reel-antic-dur: 100ms;
  --reel-antic-scale: 0.94;
  --reel-antic-lift: 0.125em;
  --reel-land-dur: 740ms;
  --reel-land-peak: 1.03;
}

.t-reel {
  display: inline-flex;
  align-items: center;
  height: var(--reel-cell);
  font-variant-numeric: tabular-nums;
}
.t-reel-col {
  position: relative;
  display: inline-block;
  height: var(--reel-cell);
  line-height: var(--reel-cell);
}
.t-reel-sizer { visibility: hidden; }
.t-reel-digit {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform, filter, opacity;
}
.t-reel-sep {
  display: inline-block;
  height: var(--reel-cell);
  line-height: var(--reel-cell);
}
/* JS drives every digit per frame from the tokens above. */

@media (prefers-reduced-motion: reduce) {
  .t-reel-digit { filter: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p26")){let t=document.createElement("style");t.id="transitions-p26",t.textContent=Eb,document.head.appendChild(t)}var Nc=50*Math.PI/180,zb=120,cg=1.8,_b=.6,Nb=.29,xb=200;function $e(t,e){let a=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(t));return Number.isNaN(a)?e:a}function _c(t,e,a){let l=document.createElement("span");l.style.cssText=`position:absolute;visibility:hidden;width:var(${e})`,t.appendChild(l);let n=l.getBoundingClientRect().width;return l.remove(),n||a*(parseFloat(getComputedStyle(t).fontSize)||24)}function Ob(t){let a=getComputedStyle(document.documentElement).getPropertyValue("--reel-ease").match(/cubic-bezier\(([^)]+)\)/);return{stepDur:$e("--reel-step-dur",130),stagger:$e("--reel-stagger",90),ease:Ab(a?a[1].split(",").map(parseFloat):[.35,-.02,.43,1]),offset:_c(t,"--reel-side-offset",.52),sideScale:$e("--reel-side-scale",.7),sideBlur:_c(t,"--reel-side-blur",.083),sideOpacity:$e("--reel-side-opacity",.17),centerScale:$e("--reel-center-scale",.9),centerBlur:_c(t,"--reel-center-blur",.042),anticDur:$e("--reel-antic-dur",100),anticScale:$e("--reel-antic-scale",.94),anticLift:_c(t,"--reel-antic-lift",.125),landDur:$e("--reel-land-dur",740),landPeak:$e("--reel-land-peak",1.03)}}function Ab([t,e,a,l]){let n=(u,i,c)=>3*u*c*(1-c)*(1-c)+3*i*c*c*(1-c)+c*c*c;return u=>{if(u<=0)return 0;if(u>=1)return 1;let i=0,c=1,o=u;for(let r=0;r<20;r++)n(t,a,o)<u?i=o:c=o,o=(i+c)/2;return n(e,l,o)}}function ig(t){return t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)}function og(t){return t>=1?0:Math.exp(-3*t)*Math.cos(3*Math.PI*t)*(1-t)}var Db=(()=>{let t=0;for(let e=1;e<400;e++)t=Math.min(t,og(e/400));return-t})();function rg(t,e){t.replaceChildren();let a=[];for(let l of e){if(l<"0"||l>"9"){let c=document.createElement("span");c.className="t-reel-sep",c.textContent=l,t.appendChild(c);continue}let n=document.createElement("span");n.className="t-reel-col";let u=document.createElement("span");u.className="t-reel-sizer",u.textContent="0",n.appendChild(u);let i=[];for(let c=0;c<10;c++){let o=document.createElement("span");o.className="t-reel-digit",o.textContent=String(c),n.appendChild(o),i.push(o)}t.appendChild(n),a.push({cells:i,digit:+l})}return a}function xc(t,e){t.cells.forEach((a,l)=>{a.style.transform="none",a.style.filter="none",a.style.zIndex="",a.style.opacity=l===e?"1":"0"})}function sg(t,e,a){let l=Math.min(t*Nc,Math.PI/2),n=(Math.cos(l)-Math.cos(Nc))/(1-Math.cos(Nc));return{angle:l,scale:a.sideScale+(e-a.sideScale)*n,back:t<=1?1+(a.sideOpacity-1)*t:a.sideOpacity*(1-(t-1)/(cg-1))}}function Cb(t,e,a,l,n,u){let i=n.offset/Math.sin(Nc);t.cells.forEach((c,o)=>{let r=((o-e)%10+10)%10;r>5&&(r-=10);let f=Math.abs(r);if(f>=cg){c.style.opacity="0";return}let g=sg(f,l,n),s=(r<0?1:-1)*i*Math.sin(g.angle),m=(n.centerBlur+(n.sideBlur-n.centerBlur)*Math.min(f,1))*a,y=Math.max(0,Math.min(1,(f-.3)/.5)),S=g.back*(1-(1-a)*y),_=g.scale,v=100-Math.round(f*10);u&&o===t.digit&&(s=s*u.arrive+u.lift,_=u.scale,S=u.opacity,v=200),c.style.transform=`translateY(${s.toFixed(2)}px) scale(${_.toFixed(4)})`,c.style.filter=m>.01?`blur(${m.toFixed(2)}px)`:"none",c.style.opacity=S.toFixed(3),c.style.zIndex=String(v)})}function Mb(t,e,a){let l=a.toLocaleString("en-US");t.setAttribute("aria-label",l);let n=rg(t,l);if(matchMedia("(prefers-reduced-motion: reduce)").matches)return n.forEach(f=>xc(f,f.digit)),()=>{};let u=Ob(t),i=String(e).padStart(n.length,"0").slice(-n.length);n.forEach((f,g)=>{f.from=+i[g],xc(f,f.from),f.from===f.digit&&(f.done=!0)});let c=performance.now(),o=0,r=()=>{let f=performance.now()-c,g=!1;n.forEach((s,m)=>{if(s.done)return;let y=f-m*u.stagger;if(y<=0){g=!0;return}let S=(s.digit-s.from+10)%10,_=s.from+S*u.ease(y/(S*u.stepDur)),v=Math.min(1,y/zb);s.landAt===void 0&&s.from+S-_<_b&&(s.landAt=f);let d=s.landAt===void 0?-1:f-s.landAt;if(d>=u.anticDur+u.landDur){xc(s,s.digit),s.done=!0;return}g=!0;let p=1+(u.centerScale-1)*v,h=v,E=null;if(d>=0){s.landFrom||(s.landFrom=sg(s.from+S-_,p,u));let D=1-ig(d/(u.anticDur+u.landDur*Nb));if(d<u.anticDur){let z=ig(d/u.anticDur);E={scale:s.landFrom.scale+(u.anticScale-s.landFrom.scale)*z,lift:-u.anticLift*z,opacity:s.landFrom.back+(1-s.landFrom.back)*z,arrive:D}}else{let z=d-u.anticDur,x=z/u.landDur,k=og(x);E={scale:x<1/6?1+(u.anticScale-1)*k:1-(u.landPeak-1)*k/Db,lift:-u.anticLift*k,opacity:1,arrive:D},h=1-Math.min(1,z/xb)}}Cb(s,_,h,p,u,E)}),g&&(o=requestAnimationFrame(r))};return r(),()=>cancelAnimationFrame(o)}function of({initial:t=100,first:e=178}){let a=(0,fl.useRef)(null),l=(0,fl.useRef)(t),[n,u]=(0,fl.useState)(t);return(0,fl.useEffect)(()=>{let c=a.current;if(n===l.current){let r=n.toLocaleString("en-US");c.setAttribute("aria-label",r),rg(c,r).forEach(f=>xc(f,f.digit));return}let o=Mb(c,l.current,n);return l.current=n,o},[n]),(0,dl.jsxs)(dl.Fragment,{children:[(0,dl.jsx)("div",{ref:a,className:"t-reel"}),(0,dl.jsx)("button",{type:"button",onClick:()=>{if(l.current===t)return u(e);let c;do c=100+Math.floor(Math.random()*900);while(c===l.current);return u(c)},children:"Animate"})]})}var Oc=T(H()),ml=T(N()),Rb=`
:root {
  --check-opacity-dur: 500ms;
  --check-rotate-dur: 500ms;
  --check-rotate-from: 80deg;
  --check-bob-dur: 500ms;
  --check-y-amount: 40px;
  --check-blur-dur: 500ms;
  --check-blur-from: 10px;
  --check-path-dur: 500ms;
  --check-path-delay: 80ms;
  --check-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --check-ease-opacity: cubic-bezier(0.22, 1, 0.36, 1);
  --check-ease-rotate: cubic-bezier(0.22, 1, 0.36, 1);
  --check-ease-bob: cubic-bezier(0.34, 1.35, 0.64, 1);
  --check-ease-path: cubic-bezier(0.22, 1, 0.36, 1);
}

/* Wrapper drives the appear animation; it doesn't own any
   sizing or color so you can drop in any icon. */
.t-success-check {
  display: inline-block;
  transform-origin: center;
  opacity: 0;
  will-change: transform, opacity, filter;
}
/* overflow: visible keeps the stroke from clipping while it
   draws; display: block kills the inline whitespace under SVGs. */
.t-success-check svg { display: block; overflow: visible; }
/* Stroke-draw setup. Replace 20 with the result of
   path.getTotalLength() for your path; round caps mean any
   sub-pixel overshoot is invisible. */
.t-success-check svg path {
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
}

.t-success-check[data-state="in"] {
  animation:
    t-check-fade   var(--check-opacity-dur) var(--check-ease-opacity) forwards,
    t-check-rotate var(--check-rotate-dur)  var(--check-ease-rotate)  forwards,
    t-check-blur   var(--check-blur-dur)    var(--check-ease-out)     forwards,
    t-check-bob    var(--check-bob-dur)     var(--check-ease-bob)     forwards;
}
.t-success-check[data-state="in"] svg path {
  animation: t-check-draw var(--check-path-dur) var(--check-ease-path) var(--check-path-delay, 0ms) forwards;
}

@keyframes t-check-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes t-check-rotate {
  from { transform: rotate(var(--check-rotate-from)); }
  to   { transform: rotate(0deg); }
}
@keyframes t-check-blur {
  from { filter: blur(var(--check-blur-from)); }
  to   { filter: blur(0); }
}
@keyframes t-check-bob {
  from { translate: 0 var(--check-y-amount); }
  to   { translate: 0 0; }
}
@keyframes t-check-draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .t-success-check { animation: none !important; opacity: 1; }
  .t-success-check svg path { animation: none !important; stroke-dashoffset: 0 !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p10")){let t=document.createElement("style");t.id="transitions-p10",t.textContent=Rb,document.head.appendChild(t)}function rf({children:t}){let[e,a]=(0,Oc.useState)("out"),l=(0,Oc.useRef)(null);return(0,ml.jsxs)(ml.Fragment,{children:[(0,ml.jsx)("button",{type:"button",onClick:()=>{a("out"),requestAnimationFrame(()=>{l.current&&l.current.offsetWidth,a("in")})},children:"Animate"}),(0,ml.jsx)("span",{ref:l,className:"t-success-check","data-state":e,"aria-hidden":"true",children:t})]})}var wa=T(H()),Du=T(N()),Ub=`
:root {
  --tabs-dur: 250ms;
  --tabs-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --tabs-text-muted: rgba(15, 15, 15, 0.8);
  --tabs-text-active: #0f0f0f;
  --tabs-bar-bg: #f1f1f1;
  --tabs-pill-bg: #ffffff;
}

/* The bar is just a flex container with padding for the pill
   to sit inside. Tabs sit on z-index: 1, the pill on z-index: 0,
   so labels read above the pill background. */
.t-tabs {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px;
  border-radius: 48px;
  background: var(--tabs-bar-bg);
}
.t-tab {
  position: relative;
  appearance: none;
  border: 0;
  background: transparent;
  height: 30px;
  padding: 4px 12px;
  color: var(--tabs-text-muted);
  cursor: pointer;
  border-radius: 48px;
  z-index: 1;
  transition: color var(--tabs-dur) var(--tabs-ease);
}
.t-tab:not([aria-selected="true"]):hover,
.t-tab[aria-selected="true"] {
  color: var(--tabs-text-active);
}

/* The pill: width + transform are written inline by JS so
   the transition tweens between the previous and next
   measured positions. */
.t-tabs-pill {
  position: absolute;
  top: 3px;
  left: 0;
  height: 30px;
  width: 0;
  background: var(--tabs-pill-bg);
  border-radius: 48px;
  transform: translateX(0);
  transition:
    transform var(--tabs-dur) var(--tabs-ease),
    width     var(--tabs-dur) var(--tabs-ease);
  will-change: transform, width;
  z-index: 0;
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .t-tabs-pill, .t-tab { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p16")){let t=document.createElement("style");t.id="transitions-p16",t.textContent=Ub,document.head.appendChild(t)}function sf({tabs:t}){let e=(0,wa.useRef)(null),a=(0,wa.useRef)(null),l=(0,wa.useRef)([]),[n,u]=(0,wa.useState)(0),i=(c,o)=>{let r=l.current[c],f=a.current;if(!r||!f)return;let g=r.offsetLeft,s=r.offsetWidth;if(o)f.style.transform=`translateX(${g}px)`,f.style.width=`${s}px`;else{let m=f.style.transition;f.style.transition="none",f.style.transform=`translateX(${g}px)`,f.style.width=`${s}px`,f.offsetWidth,f.style.transition=m}};return(0,wa.useEffect)(()=>{let c=window.requestAnimationFrame(()=>i(n,!1)),o=()=>i(n,!1);return window.addEventListener("resize",o),()=>{window.cancelAnimationFrame(c),window.removeEventListener("resize",o)}},[n]),(0,Du.jsxs)("div",{ref:e,className:"t-tabs",role:"tablist",children:[(0,Du.jsx)("span",{ref:a,className:"t-tabs-pill","aria-hidden":"true"}),t.map((c,o)=>(0,Du.jsx)("button",{ref:r=>{l.current[o]=r},type:"button",className:"t-tab",role:"tab","aria-selected":o===n,onClick:()=>{u(o),i(o,!0)},children:c},c))]})}var Cu=T(H()),vl=T(N()),wb=`
:root {
  --text-swap-dur: 150ms;
  --text-swap-translate-y: 4px;
  --text-swap-blur: 2px;
  --text-swap-ease: ease-in-out;
}

.t-text-swap {
  display: inline-block;
  transform: translateY(0);
  filter: blur(0);
  opacity: 1;
  transition:
    transform var(--text-swap-dur) var(--text-swap-ease),
    filter    var(--text-swap-dur) var(--text-swap-ease),
    opacity   var(--text-swap-dur) var(--text-swap-ease);
  will-change: transform, filter, opacity;
}
.t-text-swap.is-exit {
  transform: translateY(calc(var(--text-swap-translate-y) * -1));
  filter: blur(var(--text-swap-blur));
  opacity: 0;
}
.t-text-swap.is-enter-start {
  transform: translateY(var(--text-swap-translate-y));
  filter: blur(var(--text-swap-blur));
  opacity: 0;
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .t-text-swap { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p6")){let t=document.createElement("style");t.id="transitions-p6",t.textContent=wb,document.head.appendChild(t)}var fg=["Transaction processing...","Transaction completed"];function ff(){let[t,e]=(0,Cu.useState)(0),a=(0,Cu.useRef)(null),l=(0,Cu.useRef)(!1),n=()=>{if(l.current)return;let u=a.current;if(!u)return;l.current=!0;let i=Yb("--text-swap-dur",200);u.classList.add("is-exit"),window.setTimeout(()=>{e(c=>(c+1)%fg.length),u.classList.remove("is-exit"),u.classList.add("is-enter-start"),u.offsetWidth,u.classList.remove("is-enter-start"),l.current=!1},i)};return(0,vl.jsxs)(vl.Fragment,{children:[(0,vl.jsx)("span",{className:"t-text-swap",ref:a,children:fg[t]}),(0,vl.jsx)("button",{type:"button",onClick:n,children:"Next"})]})}function Yb(t,e){let a=getComputedStyle(document.documentElement).getPropertyValue(t).trim(),l=parseFloat(a);return Number.isFinite(l)?l:e}var Mu=T(H()),Ie=T(N()),Hb=`
:root {
  --stagger-dur: 500ms;
  --stagger-distance: 12px;
  --stagger-stagger: 40ms;
  --stagger-blur: 3px;
  --stagger-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* Lines start translated down + blurred + invisible; .is-shown
   on the parent flips them to their resting state. The second
   line's transition-delay holds it back by --stagger-stagger
   so the eye lands on the headline first. */
.t-stagger-line {
  display: block;
  opacity: 0;
  transform: translateY(var(--stagger-distance));
  filter: blur(var(--stagger-blur));
  transition:
    opacity   var(--stagger-dur) var(--stagger-ease),
    transform var(--stagger-dur) var(--stagger-ease),
    filter    var(--stagger-dur) var(--stagger-ease);
  will-change: transform, opacity, filter;
}
.t-stagger-line--2 { transition-delay: var(--stagger-stagger); }

.t-stagger.is-shown .t-stagger-line {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}
/* Exit decouples from the stagger: same fade for every line,
   no Y return, no blur \u2014 so the disappearance reads as a
   single quiet fade instead of a reverse reveal. */
.t-stagger.is-hiding .t-stagger-line {
  opacity: 0;
  transform: translateY(0);
  filter: blur(0);
  transition:
    opacity 200ms ease,
    transform 0s linear,
    filter 0s linear;
  transition-delay: 0s;
}

@media (prefers-reduced-motion: reduce) {
  .t-stagger-line { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p18")){let t=document.createElement("style");t.id="transitions-p18",t.textContent=Hb,document.head.appendChild(t)}function df({primary:t,secondary:e}){let[a,l]=(0,Mu.useState)(!1),[n,u]=(0,Mu.useState)(!1),i=(0,Mu.useRef)(null),c=()=>{a?(l(!1),u(!0),i.current&&window.clearTimeout(i.current),i.current=window.setTimeout(()=>u(!1),200)):(i.current&&window.clearTimeout(i.current),u(!1),window.requestAnimationFrame(()=>l(!0)))},o="t-stagger"+(a?" is-shown":"")+(n?" is-hiding":"");return(0,Ie.jsxs)(Ie.Fragment,{children:[(0,Ie.jsx)("button",{type:"button",onClick:c,children:"Animate"}),(0,Ie.jsxs)("div",{className:o,children:[(0,Ie.jsx)("strong",{className:"t-stagger-line t-stagger-line--1",children:t}),(0,Ie.jsx)("span",{className:"t-stagger-line t-stagger-line--2",children:e})]})]})}var mf=T(H()),vf=T(N()),Bb=`
:root {
  --reorder-shift: 220ms;
  --reorder-lift-dur: 180ms;
  --reorder-drop: 260ms;
  --reorder-lift: 1.02;
  --reorder-tilt: 0.6deg;
  --reorder-gap: 6px;
  --reorder-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --reorder-drop-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-reorder {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--reorder-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Positioned, or the z-index below is ignored and a row dragged
   downwards passes behind its later siblings. */
.t-reorder-item {
  position: relative;
  z-index: 0;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  transform: translateY(0) scale(1) rotate(0deg);
  transition:
    transform var(--reorder-shift) var(--reorder-ease),
    box-shadow var(--reorder-lift-dur) var(--reorder-ease);
  will-change: transform;
}
/* The row under the pointer is off the flow's clock entirely, so it
   tracks the finger 1:1 instead of easing behind it. */
.t-reorder-item.is-dragging {
  z-index: 2;
  cursor: grabbing;
  transform:
    translateY(var(--dy, 0px))
    scale(var(--reorder-lift))
    rotate(var(--reorder-tilt));
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
  transition: box-shadow var(--reorder-lift-dur) var(--reorder-ease);
}
.t-reorder-item.is-settling {
  z-index: 2;
  animation: t-reorder-land var(--reorder-drop) var(--reorder-drop-ease) forwards;
}
@keyframes t-reorder-land {
  from {
    transform:
      translateY(var(--dy, 0px))
      scale(var(--reorder-lift))
      rotate(var(--reorder-tilt));
  }
  to { transform: translateY(var(--rest, 0px)) scale(1) rotate(0deg); }
}

@media (prefers-reduced-motion: reduce) {
  .t-reorder-item { transition: none !important; animation: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p37")){let t=document.createElement("style");t.id="transitions-p37",t.textContent=Bb,document.head.appendChild(t)}function gf({items:t=["First","Second","Third"]}){let e=(0,mf.useRef)(null),a=(0,mf.useRef)(null),l=()=>{let c=e.current,o=parseFloat(getComputedStyle(c).rowGap)||0;return c.children[0].getBoundingClientRect().height+o},n=c=>{let o=c.target.closest(".t-reorder-item");if(!o||c.button!==0)return;let r=Array.from(e.current.children);a.current={item:o,rows:r,from:r.indexOf(o),to:r.indexOf(o),startY:c.clientY,step:l()};try{o.setPointerCapture(c.pointerId)}catch{}o.classList.add("is-dragging"),o.style.setProperty("--dy","0px")},u=c=>{let o=a.current;if(!o)return;let r=c.clientY-o.startY;o.item.style.setProperty("--dy",r+"px");let f=Math.max(0,Math.min(o.rows.length-1,o.from+Math.round(r/o.step)));f!==o.to&&(o.to=f,o.rows.forEach((g,s)=>{if(g===o.item)return;let m=0;o.from<f&&s>o.from&&s<=f&&(m=-o.step),o.from>f&&s>=f&&s<o.from&&(m=o.step),g.style.transform=`translateY(${m}px)`}))},i=()=>{let c=a.current;if(!c)return;a.current=null;let o=(c.to-c.from)*c.step;c.item.classList.remove("is-dragging"),c.item.style.setProperty("--rest",o+"px"),c.item.classList.add("is-settling");let r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--reorder-drop"))||260;window.setTimeout(()=>{let f=c.rows[c.to>c.from?c.to+1:c.to];e.current.insertBefore(c.item,f||null),c.rows.forEach(g=>{g.style.transition="none",g.style.transform="",g.style.removeProperty("--dy"),g.style.removeProperty("--rest")}),c.item.classList.remove("is-settling"),e.current.offsetHeight,c.rows.forEach(g=>{g.style.transition=""})},r)};return(0,vf.jsx)("ul",{className:"t-reorder",ref:e,onPointerDown:n,onPointerMove:u,onPointerUp:i,onPointerCancel:i,children:t.map(c=>(0,vf.jsx)("li",{className:"t-reorder-item",children:c},c))})}var dg=T(H()),gl=T(N()),qb=`
:root {
  --toast-open: 350ms;
  --toast-close: 250ms;
  --toast-distance: 16px;
  --toast-blur: 2px;
  --toast-scale: 0.97;
  --toast-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.t-toast {
  opacity: 0;
  transform: translateY(var(--toast-distance)) scale(var(--toast-scale));
  filter: blur(var(--toast-blur));
  will-change: transform, opacity, filter;
  transition:
    opacity var(--toast-close) var(--toast-ease),
    transform var(--toast-close) var(--toast-ease),
    filter var(--toast-close) var(--toast-ease);
}
.t-toast.is-open {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
  transition:
    opacity var(--toast-open) var(--toast-ease),
    transform var(--toast-open) var(--toast-ease),
    filter var(--toast-open) var(--toast-ease);
}

@media (prefers-reduced-motion: reduce) {
  .t-toast { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p22")){let t=document.createElement("style");t.id="transitions-p22",t.textContent=qb,document.head.appendChild(t)}function pf({children:t}){let[e,a]=(0,dg.useState)(!1);return(0,gl.jsxs)(gl.Fragment,{children:[(0,gl.jsx)("button",{type:"button",onClick:()=>a(l=>!l),children:"Animate"}),(0,gl.jsx)("div",{className:"t-toast"+(e?" is-open":""),role:"status","aria-hidden":!e,children:t})]})}var hf=T(H()),yf=T(N()),Lb=`
:root {
  --toggle-dur: 350ms;
  --toggle-travel: 14.66px;
  --toggle-ov1: 1px;
  --toggle-ov2: 0px;
  --toggle-track: 0ms;
  --toggle-ease: cubic-bezier(0.34, 1.35, 0.64, 1);
}

.t-toggle { transition: background var(--toggle-track) var(--toggle-ease); }
.t-toggle-thumb { translate: 0 0; will-change: translate; }
.t-toggle[data-on="true"] .t-toggle-thumb { translate: var(--toggle-travel) 0; }
.t-toggle.is-init[data-on="true"] .t-toggle-thumb { animation: t-toggle-on var(--toggle-dur) var(--toggle-ease) both; }
.t-toggle.is-init[data-on="false"] .t-toggle-thumb { animation: t-toggle-off var(--toggle-dur) var(--toggle-ease) both; }
@keyframes t-toggle-on {
  0% { translate: 0 0; }
  55% { translate: calc(var(--toggle-travel) + var(--toggle-ov1)) 0; }
  80% { translate: calc(var(--toggle-travel) - var(--toggle-ov2)) 0; }
  100% { translate: var(--toggle-travel) 0; }
}
@keyframes t-toggle-off {
  0% { translate: var(--toggle-travel) 0; }
  55% { translate: calc(0px - var(--toggle-ov1)) 0; }
  80% { translate: var(--toggle-ov2) 0; }
  100% { translate: 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .t-toggle-thumb { animation: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p27")){let t=document.createElement("style");t.id="transitions-p27",t.textContent=Lb,document.head.appendChild(t)}function bf(){let[t,e]=(0,hf.useState)(!1),[a,l]=(0,hf.useState)(!1);return(0,yf.jsx)("button",{type:"button",className:"t-toggle"+(a?" is-init":""),role:"switch","aria-checked":t,"data-on":t?"true":"false",onClick:()=>{l(!0),e(n=>!n)},children:(0,yf.jsx)("span",{className:"t-toggle-thumb","aria-hidden":"true"})})}var Ac=T(H()),En=T(N()),Gb=`
:root {
  --tt-in-dur: 150ms;
  --tt-out-dur: 50ms;
  --tt-scale: 0.98;
  --tt-delay: 80ms;
  --tt-in-ease: ease-out;
  --tt-out-ease: ease-out;
  --tt-move-dur: 160ms;
  --tt-move-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --tt-bg: #ffffff;
  --tt-fg: #2f2f2f;
}

.t-tt-group {
  position: relative;
  display: inline-flex;
}
.t-tt {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0;                 /* the JS writes the measured width */
  overflow: hidden;
  /* Individual transform properties: the travel (translate) and the
     appear (scale) run on their own clocks. */
  translate: var(--tt-x, 0px) 0;
  scale: var(--tt-scale);
  transform-origin: 50% 100%;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--tt-bg);
  color: var(--tt-fg);
  white-space: nowrap;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.06),
    0 2px 6px 0 rgba(0, 0, 0, 0.05),
    0 4px 42px 0 rgba(0, 0, 0, 0.06);
  opacity: 0;
  pointer-events: none;
  /* Default rule controls the LEAVE state: no delay, so hiding plays
     immediately. The move lanes are always live. */
  transition:
    opacity   var(--tt-out-dur) var(--tt-out-ease),
    scale     var(--tt-out-dur) var(--tt-out-ease),
    translate var(--tt-move-dur) var(--tt-move-ease),
    width     var(--tt-move-dur) var(--tt-move-ease);
}
/* The appear delay belongs ONLY to the show rule, so hiding snaps it
   back to 0. A retarget while showing carries no delay at all. */
.t-tt[data-show="true"] {
  opacity: 1;
  scale: 1;
  transition:
    opacity   var(--tt-in-dur) var(--tt-in-ease) var(--tt-delay),
    scale     var(--tt-in-dur) var(--tt-in-ease) var(--tt-delay),
    translate var(--tt-move-dur) var(--tt-move-ease),
    width     var(--tt-move-dur) var(--tt-move-ease);
}
.t-tt-text { white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .t-tt { transition: none !important; }
}
`;if(typeof document<"u"&&!document.getElementById("transitions-p17")){let t=document.createElement("style");t.id="transitions-p17",t.textContent=Gb,document.head.appendChild(t)}function Sf({id:t,items:e}){let a=(0,Ac.useRef)(null),l=(0,Ac.useRef)(null),n=(0,Ac.useRef)(null),u=()=>{l.current.setAttribute("data-show","false"),l.current.setAttribute("aria-hidden","true")},i=(c,o)=>{let r=l.current,f=r.getAttribute("data-show")==="true";n.current.textContent=o;let g=getComputedStyle(r),s=Math.ceil(n.current.scrollWidth+parseFloat(g.paddingLeft)+parseFloat(g.paddingRight)),m=a.current.getBoundingClientRect(),y=c.getBoundingClientRect(),S=y.left-m.left+y.width/2-s/2;f?(r.style.width=`${s}px`,r.style.setProperty("--tt-x",`${S}px`)):(r.style.transition="none",r.style.width=`${s}px`,r.style.setProperty("--tt-x",`${S}px`),r.offsetWidth,r.style.transition=""),r.setAttribute("data-show","true"),r.setAttribute("aria-hidden","false")};return(0,En.jsxs)("span",{ref:a,className:"t-tt-group",onPointerLeave:u,children:[e.map(c=>(0,En.jsx)("button",{type:"button",className:"t-tt-trigger","aria-describedby":t,onPointerEnter:o=>i(o.currentTarget,c.tooltip),onFocus:o=>i(o.currentTarget,c.tooltip),onBlur:u,onClick:c.onClick,children:c.label},c.label)),(0,En.jsx)("span",{ref:l,id:t,className:"t-tt",role:"tooltip","aria-hidden":"true","data-show":"false",children:(0,En.jsx)("span",{ref:n,className:"t-tt-text"})})]})}var mg={"3d-tilt":qs,accordion:Ls,"avatar-group-hover":Xs,"card-resize":Vs,"checkbox-check":Qs,"dropdown-menu-morph":Zs,"error-state-shake":Ks,"icon-swap":ks,"input-clear-with-dissolve":Js,"learn-more-hover":Fs,"like-button":Ws,"magnetic-slider":$s,"menu-dropdown":Is,"modal-open-close":Ps,"notification-badge":tf,"number-pop-in":ef,"number-subtle-change":af,"page-side-by-side":lf,"panel-reveal":nf,"shimmer-text":uf,"skeleton-loader-and-reveal":cf,"spinning-counter":of,"success-check":rf,"tabs-sliding":sf,"text-states-swap":ff,"texts-reveal":df,"to-do-reorder":gf,"toast-open-close":pf,toggle:bf,"tooltip-open-close":Sf},Tf=class extends Ru.default.Component{constructor(e){super(e),this.state={err:null}}static getDerivedStateFromError(e){return{err:String(e&&e.message||e)}}render(){return this.state.err?Ru.default.createElement("div",{style:{color:"#8b8b93",fontSize:13,padding:24,textAlign:"center",lineHeight:1.6}},"\u8BE5\u793A\u4F8B\u9700\u4EA4\u4E92\u6216\u5916\u90E8\u8D44\u6E90\u624D\u80FD\u5C55\u793A\uFF1A"+this.state.err):this.props.children}},Xb=new URLSearchParams(location.search).get("c"),vg=mg[Xb]||mg["3d-tilt"];(0,gg.createRoot)(document.getElementById("root")).render(Ru.default.createElement(Tf,null,vg?Ru.default.createElement(vg):null));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
