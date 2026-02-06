(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["components/dp-channelslive/dp-channelslive"],{"1e24":function(n,e,t){"use strict";var a;t.d(e,"b",(function(){return r})),t.d(e,"c",(function(){return u})),t.d(e,"a",(function(){return a}));var r=function(){var n=this,e=n.$createElement;n._self._c},u=[]},"3eab":function(n,e,t){"use strict";var a=t("b571f"),r=t.n(a);r.a},"44e9":function(n,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;getApp();var a={props:{params:{},data:{}},data:function(){return{Height:"",hastabbar:!1,liveInfo:[]}},mounted:function(){var n=this;wx.getChannelsLiveInfo({finderUserName:n.params.channelsLive,success:function(e){"getChannelsLiveInfo:ok"==e.errMsg&&(n.liveInfo=e)},fail:function(n){console.log(n)}})}};e.default=a},"7ebb8":function(n,e,t){"use strict";t.r(e);var a=t("44e9"),r=t.n(a);for(var u in a)"default"!==u&&function(n){t.d(e,n,(function(){return a[n]}))}(u);e["default"]=r.a},b571f:function(n,e,t){},b7ca:function(n,e,t){"use strict";t.r(e);var a=t("1e24"),r=t("7ebb8");for(var u in r)"default"!==u&&function(n){t.d(e,n,(function(){return r[n]}))}(u);t("3eab");var c,o=t("f0c5"),i=Object(o["a"])(r["default"],a["b"],a["c"],!1,null,null,null,!1,a["a"],c);e["default"]=i.exports}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'components/dp-channelslive/dp-channelslive-create-component',
    {
        'components/dp-channelslive/dp-channelslive-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('543d')['createComponent'](__webpack_require__("b7ca"))
        })
    },
    [['components/dp-channelslive/dp-channelslive-create-component']]
]);
