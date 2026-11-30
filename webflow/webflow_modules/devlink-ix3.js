/*!
 * Webflow: Front-end site library
 * @license MIT
 * Inline scripts may access the api using an async handler:
 *   var Webflow = Webflow || [];
 *   Webflow.push(readyFunction);
 */

var pl = Object.create;
var Yt = Object.defineProperty;
var hl = Object.getOwnPropertyDescriptor;
var gl = Object.getOwnPropertyNames;
var ml = Object.getPrototypeOf,
  yl = Object.prototype.hasOwnProperty;
var Tl = (n, e, t) =>
  e in n
    ? Yt(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (n[e] = t);
var O = (n, e) => () => (e || n((e = { exports: {} }).exports, e), e.exports);
var vl = (n, e, t, r) => {
  if ((e && typeof e == "object") || typeof e == "function")
    for (let o of gl(e))
      !yl.call(n, o) &&
        o !== t &&
        Yt(n, o, {
          get: () => e[o],
          enumerable: !(r = hl(e, o)) || r.enumerable,
        });
  return n;
};
var vs = (n, e, t) => (
  (t = n != null ? pl(ml(n)) : {}),
  vl(
    e || !n || !n.__esModule
      ? Yt(t, "default", { value: n, enumerable: !0 })
      : t,
    n
  )
);
var ct = (n, e, t) => (Tl(n, typeof e != "symbol" ? e + "" : e, t), t);
var Es = O((tn) => {
  "use strict";
  Object.defineProperty(tn, "__esModule", { value: !0 });
  function bl(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  bl(tn, {
    CORE_OPERATORS: function () {
      return Zt;
    },
    DEFAULTS: function () {
      return Jt;
    },
    DEFAULT_CUSTOM_EASE: function () {
      return Al;
    },
    EASE_DEFAULTS: function () {
      return bs;
    },
    PERCENT_CANVAS_DURATION_S: function () {
      return Ol;
    },
    RELATIONSHIP_TYPES: function () {
      return en;
    },
    STANDARD_TRIGGER_ALLOWED_CONTROLS: function () {
      return _l;
    },
    TimelineControlType: function () {
      return Xt;
    },
    TweenType: function () {
      return Qt;
    },
    isValidControlType: function () {
      return El;
    },
    tweenTypeFromName: function () {
      return Sl;
    },
    tweenTypeToName: function () {
      return wl;
    },
  });
  var Xt;
  (function (n) {
    (n.STANDARD = "standard"),
      (n.SCROLL = "scroll"),
      (n.LOAD = "load"),
      (n.CONTINUOUS = "continuous");
  })(Xt || (Xt = {}));
  function El(n) {
    return (
      n === "standard" || n === "scroll" || n === "load" || n === "continuous"
    );
  }
  var Qt;
  (function (n) {
    (n[(n.To = 0)] = "To"),
      (n[(n.From = 1)] = "From"),
      (n[(n.FromTo = 2)] = "FromTo"),
      (n[(n.Set = 3)] = "Set");
  })(Qt || (Qt = {}));
  function Sl(n) {
    switch (n) {
      case "to":
        return 0;
      case "from":
        return 1;
      case "both":
        return 2;
      case "set":
        return 3;
    }
  }
  function wl(n) {
    switch (n) {
      case 0:
        return "to";
      case 1:
        return "from";
      case 2:
        return "both";
      case 3:
        return "set";
      default:
        return null;
    }
  }
  var Zt;
  (function (n) {
    (n.AND = "wf:and"), (n.OR = "wf:or");
  })(Zt || (Zt = {}));
  var Jt;
  (function (n) {
    n[(n.DURATION = 0.5)] = "DURATION";
  })(Jt || (Jt = {}));
  var Ol = 1,
    en;
  (function (n) {
    (n.NONE = "none"),
      (n.WITHIN = "within"),
      (n.DIRECT_CHILD_OF = "direct-child-of"),
      (n.CONTAINS = "contains"),
      (n.DIRECT_PARENT_OF = "direct-parent-of"),
      (n.NEXT_TO = "next-to"),
      (n.NEXT_SIBLING_OF = "next-sibling-of"),
      (n.PREV_SIBLING_OF = "prev-sibling-of");
  })(en || (en = {}));
  var bs = {
      back: { type: "back", curve: "out", power: 1.7 },
      elastic: { type: "elastic", curve: "out", amplitude: 1, period: 0.3 },
      steps: { type: "steps", stepCount: 6 },
      rough: {
        type: "rough",
        templateCurve: "none.inOut",
        points: 20,
        strength: 1,
        taper: "none",
        randomizePoints: !0,
        clampPoints: !1,
      },
      slowMo: { type: "slowMo", linearRatio: 0.7, power: 0.7, yoyoMode: !1 },
      expoScale: {
        type: "expoScale",
        startingScale: 0.05,
        endingScale: 1,
        templateCurve: "none.inOut",
      },
      customWiggle: {
        type: "customWiggle",
        wiggles: 10,
        wiggleType: "easeOut",
      },
      customBounce: {
        type: "customBounce",
        strength: 0.7,
        squash: 1,
        endAtStart: !1,
      },
      customEase: {
        type: "customEase",
        bezierCurve: "M0,160 C40,160 24,96 80,96 136,96 120,0 160,0",
      },
    },
    Al = bs.back,
    _l = [
      "restart",
      "play",
      "reverse",
      "reverseFlipEase",
      "pause",
      "resume",
      "togglePlayReverse",
      "togglePlayReverseFlipEase",
      "stop",
      "none",
    ];
});
var Ss = O((nn) => {
  "use strict";
  Object.defineProperty(nn, "__esModule", { value: !0 });
  function Il(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Il(nn, {
    claimPageLevelTriggerWin: function () {
      return Cl;
    },
    getPageLevelTriggerState: function () {
      return Rl;
    },
    hasPageLevelTriggerWon: function () {
      return Ml;
    },
    releasePageLevelTriggerFired: function () {
      return xl;
    },
    resetPageLevelTriggerState: function () {
      return Pl;
    },
  });
  var Re = new WeakMap();
  function Rl(n) {
    let e = Re.get(n);
    return (
      e || ((e = { fired: !1, won: !1, deadline: void 0 }), Re.set(n, e)), e
    );
  }
  function Ml(n) {
    return Re.get(n)?.won === !0;
  }
  function Cl(n) {
    let e = Re.get(n);
    e && (e.won = !0);
  }
  function Pl(n) {
    Re.delete(n);
  }
  function xl(n) {
    let e = Re.get(n);
    e && ((e.fired = !1), (e.won = !1));
  }
});
var ws = O((on) => {
  "use strict";
  Object.defineProperty(on, "__esModule", { value: !0 });
  Object.defineProperty(on, "RuntimeBuilder", {
    enumerable: !0,
    get: function () {
      return rn;
    },
  });
  var rn = class {
    baseInfo;
    extensions = [];
    lifecycle = {};
    constructor(e) {
      this.baseInfo = e;
    }
    addTrigger(e, t) {
      let r = `${this.baseInfo.namespace}:${e}`;
      return (
        this.extensions.push({
          extensionPoint: "trigger",
          id: r,
          triggerType: r,
          implementation: t,
        }),
        this
      );
    }
    addRoleActivationObserver(e, t) {
      let r = `${this.baseInfo.namespace}:${e}`;
      return (
        this.extensions.push({
          extensionPoint: "roleActivationObserver",
          id: r,
          implementation: t,
        }),
        this
      );
    }
    addRoleAppliedQuery(e, t) {
      let r = `${this.baseInfo.namespace}:${e}`;
      return (
        this.extensions.push({
          extensionPoint: "roleAppliedQuery",
          id: r,
          implementation: t,
        }),
        this
      );
    }
    addTriggerContract(e, t) {
      let r = `${this.baseInfo.namespace}:${e}`;
      return (
        this.extensions.push({
          extensionPoint: "triggerContract",
          id: r,
          implementation: t,
        }),
        this
      );
    }
    addAction(e, t) {
      let r = `${this.baseInfo.namespace}:${e}`;
      return (
        this.extensions.push({
          extensionPoint: "action",
          id: r,
          actionType: r,
          implementation: t,
        }),
        this
      );
    }
    addTargetResolver(e, t) {
      let r = `${this.baseInfo.namespace}:${e}`;
      return (
        this.extensions.push({
          extensionPoint: "targetResolver",
          id: r,
          resolverType: r,
          implementation: t,
        }),
        this
      );
    }
    addCondition(e, t) {
      let r = `${this.baseInfo.namespace}:${e}`;
      return (
        this.extensions.push({
          extensionPoint: "condition",
          id: r,
          conditionType: r,
          implementation: t,
        }),
        this
      );
    }
    onInitialize(e) {
      return (this.lifecycle.initialize = e), this;
    }
    onActivate(e) {
      return (this.lifecycle.activate = e), this;
    }
    onDeactivate(e) {
      return (this.lifecycle.deactivate = e), this;
    }
    onDispose(e) {
      return (this.lifecycle.dispose = e), this;
    }
    createManifest() {
      let e = this.extensions.map((t) => `${t.extensionPoint}:${t.id}`);
      return {
        id: [this.baseInfo.namespace, this.baseInfo.pluginId],
        version: this.baseInfo.version,
        name: this.baseInfo.displayName || this.baseInfo.pluginId,
        description: this.baseInfo.description || "",
        dependencies: this.baseInfo.dependencies,
        features: e,
      };
    }
    buildRuntime() {
      return {
        manifest: this.createManifest(),
        extensions: this.extensions,
        ...this.lifecycle,
      };
    }
  };
});
var Os = O((ln) => {
  "use strict";
  Object.defineProperty(ln, "__esModule", { value: !0 });
  function Ll(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Ll(ln, {
    ConditionCategoryBuilder: function () {
      return ft;
    },
    DesignBuilder: function () {
      return cn;
    },
    TargetCategoryBuilder: function () {
      return lt;
    },
    TriggerCategoryBuilder: function () {
      return ut;
    },
  });
  var sn = class {
      categoryBuilder;
      groupConfig;
      properties;
      constructor(e, t) {
        (this.categoryBuilder = e),
          (this.groupConfig = t),
          (this.properties = []);
      }
      addProperty(e, t, r) {
        return (
          this.properties.push({
            id: e,
            schema: { ...t, description: r?.description || t.description },
          }),
          this
        );
      }
      addGroup(e) {
        return (
          this.categoryBuilder.finalizeGroup({
            ...this.groupConfig,
            properties: this.properties,
          }),
          this.categoryBuilder.clearCurrentGroupBuilder(),
          this.categoryBuilder.addGroup(e)
        );
      }
      getGroupData() {
        return { ...this.groupConfig, properties: this.properties };
      }
    },
    an = class {
      categoryId;
      config;
      displayGroups;
      currentGroupBuilder;
      constructor(e, t) {
        (this.categoryId = e),
          (this.config = t),
          (this.displayGroups = []),
          (this.currentGroupBuilder = null);
      }
      addGroup(e) {
        return (
          this.currentGroupBuilder &&
            this.finalizeGroup(this.currentGroupBuilder.getGroupData()),
          (this.currentGroupBuilder = new sn(this, e)),
          this.currentGroupBuilder
        );
      }
      finalizeGroup(e) {
        this.displayGroups.push(e);
      }
      clearCurrentGroupBuilder() {
        this.currentGroupBuilder = null;
      }
      getDefinition() {
        this.currentGroupBuilder &&
          (this.finalizeGroup(this.currentGroupBuilder.getGroupData()),
          (this.currentGroupBuilder = null));
        let e = this.displayGroups.flatMap((t) => t.properties);
        return {
          id: this.categoryId,
          properties: e,
          propertyType: this.config.propertyType || "tween",
          displayGroups: this.displayGroups,
        };
      }
    },
    lt = class {
      categoryId;
      config;
      targets;
      constructor(e, t) {
        (this.categoryId = e), (this.config = t), (this.targets = []);
      }
      addTargetSchema(e, t) {
        return this.targets.push({ id: e, schema: t }), this;
      }
      getDefinition() {
        return {
          id: this.categoryId,
          label: this.config.label,
          order: this.config.order,
          targets: this.targets,
        };
      }
    },
    ut = class {
      categoryId;
      config;
      triggers;
      constructor(e, t) {
        (this.categoryId = e), (this.config = t), (this.triggers = []);
      }
      addTriggerSchema(e, t) {
        return this.triggers.push({ id: e, schema: t }), this;
      }
      getDefinition() {
        return {
          id: this.categoryId,
          label: this.config.label,
          order: this.config.order,
          triggers: this.triggers,
        };
      }
    },
    ft = class {
      categoryId;
      config;
      conditions;
      constructor(e, t) {
        (this.categoryId = e), (this.config = t), (this.conditions = []);
      }
      addConditionSchema(e, t) {
        return this.conditions.push({ id: e, schema: t }), this;
      }
      getDefinition() {
        return {
          id: this.categoryId,
          label: this.config.label,
          order: this.config.order,
          conditions: this.conditions,
        };
      }
    },
    cn = class {
      baseInfo;
      categories = new Map();
      targetCategories = new Map();
      triggerCategories = new Map();
      conditionCategories = new Map();
      actionPresets = new Map();
      reducerHooks = [];
      constructor(e) {
        this.baseInfo = e;
      }
      addCategory(e, t = {}) {
        let r = new an(e, t);
        return this.categories.set(e, r), r;
      }
      addTargetCategory(e, t) {
        let r = new lt(e, t);
        return this.targetCategories.set(e, r), r;
      }
      addTriggerCategory(e, t) {
        let r = new ut(e, t);
        return this.triggerCategories.set(e, r), r;
      }
      addConditionCategory(e, t) {
        let r = new ft(e, t);
        return this.conditionCategories.set(e, r), r;
      }
      addActionPreset(e, t) {
        let r = `${this.baseInfo.namespace}:${e}`;
        return (
          this.actionPresets.set(r, {
            id: r,
            name: t.name,
            description: t.description,
            icon: t.icon,
            timelineIcon: t.timelineIcon,
            type: "plugin",
            categoryId: t.categoryId,
            action: t.action,
            customEditor: t.customEditor,
            targetFilter: t.targetFilter,
            designerTargetFilter: t.designerTargetFilter,
            customTargetComponent: t.customTargetComponent,
          }),
          this
        );
      }
      addReducerHooks(e) {
        return this.reducerHooks.push(e), this;
      }
      buildDesign() {
        let e = [];
        for (let [, i] of this.categories) e.push(i.getDefinition());
        let t = [];
        for (let [, i] of this.targetCategories) t.push(i.getDefinition());
        let r = [];
        for (let [, i] of this.triggerCategories) r.push(i.getDefinition());
        let o = [];
        for (let [, i] of this.conditionCategories) o.push(i.getDefinition());
        let s = [];
        for (let [, i] of this.actionPresets) s.push(i);
        return {
          namespace: this.baseInfo.namespace,
          pluginId: this.baseInfo.pluginId,
          version: this.baseInfo.version,
          displayName: this.baseInfo.displayName,
          description: this.baseInfo.description,
          categories: e.length > 0 ? e : void 0,
          targetCategories: t.length > 0 ? t : void 0,
          triggerCategories: r.length > 0 ? r : void 0,
          conditionCategories: o.length > 0 ? o : void 0,
          actionPresets: s.length > 0 ? s : void 0,
          reducerHooks:
            this.reducerHooks.length > 0 ? [...this.reducerHooks] : void 0,
        };
      }
    };
});
var As = O((fn) => {
  "use strict";
  Object.defineProperty(fn, "__esModule", { value: !0 });
  Object.defineProperty(fn, "TransformBuilder", {
    enumerable: !0,
    get: function () {
      return un;
    },
  });
  var un = class {
    baseInfo;
    triggerTransforms = new Map();
    targetTransforms = new Map();
    conditionTransforms = new Map();
    actionTransforms = new Map();
    constructor(e) {
      this.baseInfo = e;
    }
    addTargetTransform(e, t) {
      return (
        this.targetTransforms.set(
          this.createExtensionKey(e),
          function (o, s, i) {
            return t(o, s, i);
          }
        ),
        this
      );
    }
    addTriggerTransform(e, t) {
      return (
        this.triggerTransforms.set(
          this.createExtensionKey(e),
          function (o, s, i) {
            return t(o, s, i);
          }
        ),
        this
      );
    }
    addConditionTransform(e, t) {
      return (
        this.conditionTransforms.set(
          this.createExtensionKey(e),
          function (o, s, i) {
            return t(o, s, i);
          }
        ),
        this
      );
    }
    addActionTransform(e, t) {
      return (
        this.actionTransforms.set(
          this.createExtensionKey(e),
          function (o, s, i) {
            return t(o, s, i);
          }
        ),
        this
      );
    }
    createExtensionKey(e) {
      return `${this.baseInfo.namespace}:${e}`;
    }
    buildTransform() {
      return {
        namespace: this.baseInfo.namespace,
        pluginId: this.baseInfo.pluginId,
        version: this.baseInfo.version,
        displayName: this.baseInfo.displayName,
        description: this.baseInfo.description,
        triggerTransforms: this.triggerTransforms,
        targetTransforms: this.targetTransforms,
        conditionTransforms: this.conditionTransforms,
        actionTransforms: this.actionTransforms,
      };
    }
  };
});
var Is = O((_s) => {
  "use strict";
  Object.defineProperty(_s, "__esModule", { value: !0 });
});
var K = O((ye) => {
  "use strict";
  Object.defineProperty(ye, "__esModule", { value: !0 });
  function kl(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  kl(ye, {
    CORE_OPERATORS: function () {
      return Z.CORE_OPERATORS;
    },
    DEFAULTS: function () {
      return Z.DEFAULTS;
    },
    DEFAULT_CUSTOM_EASE: function () {
      return Z.DEFAULT_CUSTOM_EASE;
    },
    EASE_DEFAULTS: function () {
      return Z.EASE_DEFAULTS;
    },
    PERCENT_CANVAS_DURATION_S: function () {
      return Z.PERCENT_CANVAS_DURATION_S;
    },
    RELATIONSHIP_TYPES: function () {
      return Z.RELATIONSHIP_TYPES;
    },
    STANDARD_TRIGGER_ALLOWED_CONTROLS: function () {
      return Z.STANDARD_TRIGGER_ALLOWED_CONTROLS;
    },
    TimelineControlType: function () {
      return Z.TimelineControlType;
    },
    TweenType: function () {
      return Z.TweenType;
    },
    claimPageLevelTriggerWin: function () {
      return Ue.claimPageLevelTriggerWin;
    },
    getPageLevelTriggerState: function () {
      return Ue.getPageLevelTriggerState;
    },
    hasPageLevelTriggerWon: function () {
      return Ue.hasPageLevelTriggerWon;
    },
    isValidControlType: function () {
      return Z.isValidControlType;
    },
    releasePageLevelTriggerFired: function () {
      return Ue.releasePageLevelTriggerFired;
    },
    resetPageLevelTriggerState: function () {
      return Ue.resetPageLevelTriggerState;
    },
    tweenTypeFromName: function () {
      return Z.tweenTypeFromName;
    },
    tweenTypeToName: function () {
      return Z.tweenTypeToName;
    },
  });
  var Z = Es(),
    Ue = Ss();
  dt(ws(), ye);
  dt(Os(), ye);
  dt(As(), ye);
  dt(Is(), ye);
  function dt(n, e) {
    return (
      Object.keys(n).forEach(function (t) {
        t !== "default" &&
          !Object.prototype.hasOwnProperty.call(e, t) &&
          Object.defineProperty(e, t, {
            enumerable: !0,
            get: function () {
              return n[t];
            },
          });
      }),
      n
    );
  }
});
var re = O((dn) => {
  "use strict";
  Object.defineProperty(dn, "__esModule", { value: !0 });
  function Nl(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Nl(dn, {
    DEFAULT_ROOT_FONT_SIZE_PX: function () {
      return Vl;
    },
    EASING_NAMES: function () {
      return Kl;
    },
    buildCustomEaseId: function () {
      return Wl;
    },
    buildEaseContextId: function () {
      return zl;
    },
    debounce: function () {
      return ql;
    },
    defaultSplitClass: function () {
      return $l;
    },
    hasResolvableScrollUnit: function () {
      return Gl;
    },
    isValidControlType: function () {
      return Fl;
    },
    resolveScrollUnits: function () {
      return Ul;
    },
    throttle: function () {
      return Hl;
    },
    toSeconds: function () {
      return Dl;
    },
  });
  var pt = K();
  function Fl(n) {
    return (
      n === pt.TimelineControlType.STANDARD ||
      n === pt.TimelineControlType.SCROLL ||
      n === pt.TimelineControlType.LOAD ||
      n === pt.TimelineControlType.CONTINUOUS
    );
  }
  function Dl(n) {
    return typeof n == "string" ? parseFloat(n) / 1e3 : n;
  }
  var Vl = 16,
    Rs = "vh|vw|rem",
    Ms = "\\d+(?:\\.\\d+)?",
    Bl = new RegExp(`${Ms}(?:${Rs})`),
    jl = new RegExp(`(${Ms})(${Rs})`, "g");
  function Gl(n) {
    return Bl.test(n);
  }
  function Ul(n, e) {
    return n.replace(jl, (t, r, o) =>
      String(Math.round(parseFloat(r) * e[o] * 100) / 100)
    );
  }
  function $l(n) {
    return `gsap_split_${n}++`;
  }
  var ql = (
      n,
      e = 0,
      { leading: t = !1, trailing: r = !0, maxWait: o } = {}
    ) => {
      let s,
        i = 0,
        a,
        c,
        l = () => {
          (i = 0), (s = void 0), r && n.apply(a, c);
        };
      function u(...d) {
        (a = this), (c = d), i || ((i = performance.now()), t && n.apply(a, c));
        let f = performance.now() - i;
        if (o && f >= o) {
          clearTimeout(s), l();
          return;
        }
        clearTimeout(s), (s = setTimeout(l, e));
      }
      return (
        (u.cancel = () => {
          clearTimeout(s), (s = void 0), (i = 0);
        }),
        u
      );
    },
    Hl = (n, e = 0, { leading: t = !0, trailing: r = !0, maxWait: o } = {}) => {
      let s = 0,
        i,
        a,
        c,
        l = (d) => {
          (s = d), (i = void 0), n.apply(a, c);
        };
      function u(...d) {
        let f = performance.now();
        !s && !t && (s = f);
        let p = e - (f - s);
        (a = this),
          (c = d),
          p <= 0 || (o && f - s >= o)
            ? (i && (clearTimeout(i), (i = void 0)), l(f))
            : r && !i && (i = setTimeout(() => l(performance.now()), p));
      }
      return (
        (u.cancel = () => {
          clearTimeout(i), (i = void 0), (s = 0);
        }),
        u
      );
    };
  function zl(n, e) {
    return `${n}-${e}`;
  }
  function Wl(n, e) {
    return e ? `${n}-${e}` : n;
  }
  var Kl = [
    "none",
    "power1.in",
    "power1.out",
    "power1.inOut",
    "power2.in",
    "power2.out",
    "power2.inOut",
    "power3.in",
    "power3.out",
    "power3.inOut",
    "power4.in",
    "power4.out",
    "power4.inOut",
    "back.in",
    "back.out",
    "back.inOut",
    "bounce.in",
    "bounce.out",
    "bounce.inOut",
    "circ.in",
    "circ.out",
    "circ.inOut",
    "elastic.in",
    "elastic.out",
    "elastic.inOut",
    "expo.in",
    "expo.out",
    "expo.inOut",
    "sine.in",
    "sine.out",
    "sine.inOut",
  ];
});
var Cs = O((pn) => {
  "use strict";
  Object.defineProperty(pn, "__esModule", { value: !0 });
  Object.defineProperty(pn, "EventManager", {
    enumerable: !0,
    get: function () {
      return ht;
    },
  });
  var $e = re(),
    Me = class {
      elementHandlers = new WeakMap();
      eventTypeHandlers = new Map();
      customEventTypes = new Map();
      delegatedHandlers = new Map();
      batchedEvents = new Map();
      batchFrameId = null;
      defaultMaxBatchSize = 10;
      defaultMaxBatchAge = 100;
      defaultErrorHandler = (e, t) =>
        console.error("[EventManager] Error handling event:", e, t);
      constructor() {}
      static getInstance() {
        return Me.instance || (Me.instance = new Me()), Me.instance;
      }
      addEventListener(e, t, r, o) {
        try {
          let s = o?.kind === "custom",
            i = {
              ...(s ? { delegate: !1, passive: !0, batch: !1 } : Xl[t] || {}),
              ...o,
              errorHandler: o?.errorHandler || this.defaultErrorHandler,
            };
          if (!s && t === "load" && "complete" in e && e.complete)
            return (
              setTimeout(() => {
                try {
                  r(new Event("load"), e);
                } catch (u) {
                  i.errorHandler?.(u, new Event("load"));
                }
              }, 0),
              () => {}
            );
          if (!e || !e.addEventListener)
            throw new Error("Invalid element provided to addEventListener");
          let a = this.createWrappedHandler(r, i, e),
            c = this.registerHandler(e, t, r, a.handler, i, s, a.cleanup);
          if (s)
            return () => {
              this.removeHandler(e, t, r, !0), c.cleanup?.();
            };
          let l = new AbortController();
          return (
            i.delegate
              ? this.ensureDelegatedHandler(t)
              : (Yl(i) || e).addEventListener(t, c.wrappedHandler, {
                  passive: i.passive,
                  capture: i.capture,
                  signal: l.signal,
                }),
            () => {
              l.abort(), this.removeHandler(e, t, r, !1);
            }
          );
        } catch (s) {
          return o?.errorHandler?.(s, new Event(t)), () => {};
        }
      }
      emit(e, t, r, o) {
        try {
          let s = this.customEventTypes.get(e);
          if (!s?.size) return;
          let i = new CustomEvent(e, {
            detail: t,
            bubbles: o?.bubbles ?? !0,
            cancelable: !0,
          });
          for (let a of s)
            if (!r || r === a.element || a.element.contains(r))
              try {
                a.wrappedHandler(i);
              } catch (c) {
                console.error(`[EventManager] Error emitting ${e}:`, c);
              }
        } catch (s) {
          console.error(`[EventManager] Error emitting custom event ${e}:`, s);
        }
      }
      dispose() {
        this.batchFrameId !== null &&
          (cancelAnimationFrame(this.batchFrameId),
          (this.batchFrameId = null),
          this.batchedEvents.clear());
        for (let [, e] of this.delegatedHandlers) e.controller.abort();
        for (let [, e] of this.eventTypeHandlers)
          for (let t of e) t.cleanup?.();
        for (let [, e] of this.customEventTypes) for (let t of e) t.cleanup?.();
        this.delegatedHandlers.clear(),
          (this.elementHandlers = new WeakMap()),
          this.eventTypeHandlers.clear(),
          this.customEventTypes.clear();
      }
      createWrappedHandler(e, t, r) {
        let o = (s) => {
          try {
            let i =
              t.target === "window"
                ? window
                : t.target === "document"
                ? document
                : r;
            e(s, i);
          } catch (i) {
            (t.errorHandler || this.defaultErrorHandler)(i, s);
          }
        };
        if (t.batch) {
          let s = (i) => {
            let a = i.type || "unknown";
            this.batchedEvents.has(a) || this.batchedEvents.set(a, []),
              this.batchedEvents
                .get(a)
                .push({
                  event: i,
                  target: r,
                  timestamp: i.timeStamp || performance.now(),
                }),
              this.batchFrameId == null &&
                (this.batchFrameId = requestAnimationFrame(() =>
                  this.processBatchedEvents()
                ));
          };
          if (t.throttleMs && t.throttleMs > 0) {
            let i = (0, $e.throttle)(o, t.throttleMs);
            return { handler: s, cleanup: i.cancel };
          }
          if (t.debounceMs && t.debounceMs > 0) {
            let i = (0, $e.debounce)(o, t.debounceMs);
            return { handler: s, cleanup: i.cancel };
          }
          return { handler: s };
        }
        if (t.throttleMs && t.throttleMs > 0) {
          let s = (0, $e.throttle)(o, t.throttleMs);
          if (t.debounceMs && t.debounceMs > 0) {
            let i = (0, $e.debounce)(s, t.debounceMs);
            return {
              handler: i,
              cleanup: () => {
                i.cancel?.(), s.cancel?.();
              },
            };
          }
          return { handler: s, cleanup: s.cancel };
        }
        if (t.debounceMs && t.debounceMs > 0) {
          let s = (0, $e.debounce)(o, t.debounceMs);
          return { handler: s, cleanup: s.cancel };
        }
        return { handler: o };
      }
      processBatchedEvents() {
        if (this.batchFrameId === null) return;
        this.batchFrameId = null;
        let e = performance.now();
        for (let [t, r] of this.batchedEvents) {
          let o = this.eventTypeHandlers.get(t);
          if (!o?.size) continue;
          let s = r.filter((a) => e - a.timestamp < this.defaultMaxBatchAge);
          if (!s.length) continue;
          s.sort((a, c) => a.timestamp - c.timestamp);
          let i =
            s.length <= this.defaultMaxBatchSize
              ? s
              : s.slice(-this.defaultMaxBatchSize);
          for (let { event: a, target: c } of i) {
            let l = a;
            (l.batchTimestamp = e), (l.batchSize = i.length);
            for (let u of o)
              try {
                (u.config.delegate ||
                  u.config.target === "window" ||
                  u.config.target === "document" ||
                  c === a.target ||
                  c.contains(a.target)) &&
                  u.wrappedHandler(l);
              } catch (d) {
                (u.config.errorHandler || this.defaultErrorHandler)(d, l);
              }
          }
        }
        this.batchedEvents.clear();
      }
      ensureDelegatedHandler(e) {
        if (this.delegatedHandlers.has(e)) return;
        let t = new AbortController(),
          r = (s) => {
            let i = this.eventTypeHandlers.get(e);
            if (!i?.size) return;
            let a = s.composedPath
              ? s.composedPath()
              : s.target
              ? [s.target]
              : [];
            for (let c of a)
              if (c instanceof Element) {
                for (let l of i) {
                  if (!l.config.delegate) continue;
                  if (l.element === c || l.element.contains(c))
                    try {
                      l.wrappedHandler(s);
                    } catch (d) {
                      console.error(`[EventDelegator] Error for ${e}:`, d);
                    }
                }
                if (!s.bubbles) break;
              }
          },
          o = [
            "focus",
            "blur",
            "focusin",
            "focusout",
            "mouseenter",
            "mouseleave",
          ].includes(e);
        document.addEventListener(e, r, {
          passive: !1,
          capture: o,
          signal: t.signal,
        }),
          this.delegatedHandlers.set(e, { handler: r, controller: t });
      }
      registerHandler(e, t, r, o, s, i, a) {
        let c = {
          element: e,
          originalHandler: r,
          wrappedHandler: o,
          config: s,
          cleanup: a,
        };
        if (i) {
          let l = this.customEventTypes.get(t) || new Set();
          l.add(c), this.customEventTypes.set(t, l);
        } else {
          let l = this.elementHandlers.get(e) || new Set();
          l.add(c), this.elementHandlers.set(e, l);
          let u = this.eventTypeHandlers.get(t) || new Set();
          u.add(c), this.eventTypeHandlers.set(t, u);
        }
        return c;
      }
      removeHandler(e, t, r, o) {
        if (o) {
          let s = this.customEventTypes.get(t);
          if (!s?.size) return;
          for (let i of s)
            if (i.element === e && i.originalHandler === r) {
              s.delete(i),
                s.size || this.customEventTypes.delete(t),
                i.cleanup?.();
              break;
            }
        } else {
          let s = this.eventTypeHandlers.get(t);
          if (!s?.size) return;
          let i = this.elementHandlers.get(e);
          if (!i?.size) return;
          let a;
          for (let c of i)
            if (c.originalHandler === r) {
              a = c;
              break;
            }
          if (a) {
            if ((i.delete(a), s.delete(a), !s.size)) {
              this.eventTypeHandlers.delete(t);
              let c = this.delegatedHandlers.get(t);
              c && (c.controller.abort(), this.delegatedHandlers.delete(t));
            }
            a.cleanup?.();
          }
        }
      }
    },
    ht = Me;
  ct(ht, "instance");
  function Yl(n) {
    return n.target === "window"
      ? window
      : n.target === "document"
      ? document
      : null;
  }
  var Xl = {
    load: { delegate: !1, passive: !0 },
    DOMContentLoaded: { target: "document", passive: !0 },
    readystatechange: { target: "document", passive: !0 },
    beforeunload: { target: "window", passive: !1 },
    unload: { target: "window", passive: !1 },
    pageshow: { target: "window", passive: !0 },
    pagehide: { target: "window", passive: !0 },
    click: { delegate: !0, passive: !1 },
    dblclick: { delegate: !0, passive: !0 },
    mousedown: { delegate: !0, passive: !0 },
    mouseup: { delegate: !0, passive: !0 },
    mousemove: { delegate: !0, batch: !0, passive: !0 },
    mouseenter: { delegate: !1, passive: !0 },
    mouseleave: { delegate: !1, passive: !0 },
    mouseout: { delegate: !0, passive: !0 },
    contextmenu: { delegate: !0, passive: !1 },
    wheel: { delegate: !0, throttleMs: 16, passive: !0, batch: !0 },
    touchstart: { delegate: !0, passive: !0 },
    touchend: { delegate: !0, passive: !1 },
    touchmove: { delegate: !0, batch: !0, passive: !0 },
    touchcancel: { delegate: !0, passive: !0 },
    pointerdown: { delegate: !0, passive: !0 },
    pointerup: { delegate: !0, passive: !0 },
    pointermove: { delegate: !0, batch: !0, passive: !0 },
    pointerenter: { delegate: !1, passive: !0 },
    pointerleave: { delegate: !1, passive: !0 },
    pointercancel: { delegate: !0, passive: !0 },
    keydown: { delegate: !0, passive: !1 },
    keyup: { delegate: !0, passive: !1 },
    keypress: { delegate: !0, passive: !1 },
    input: { delegate: !0, passive: !1 },
    change: { delegate: !0, passive: !1 },
    focus: { delegate: !1, passive: !0 },
    blur: { delegate: !1, passive: !0 },
    focusin: { delegate: !0, passive: !0 },
    focusout: { delegate: !0, passive: !0 },
    submit: { delegate: !0, passive: !1 },
    reset: { delegate: !0, passive: !1 },
    select: { delegate: !0, passive: !0 },
    selectionchange: { target: "document", passive: !0 },
    dragstart: { delegate: !0, passive: !1 },
    drag: { delegate: !0, passive: !0 },
    dragenter: { delegate: !0, passive: !1 },
    dragleave: { delegate: !0, passive: !0 },
    dragover: { delegate: !0, passive: !1 },
    drop: { delegate: !0, passive: !1 },
    dragend: { delegate: !0, passive: !0 },
    play: { delegate: !0, passive: !0 },
    pause: { delegate: !0, passive: !0 },
    ended: { delegate: !0, passive: !0 },
    timeupdate: { delegate: !0, batch: !0, passive: !0 },
    canplay: { delegate: !0, passive: !0 },
    canplaythrough: { delegate: !0, passive: !0 },
    loadeddata: { delegate: !0, passive: !0 },
    animationstart: { delegate: !0, passive: !0 },
    animationend: { delegate: !0, passive: !0 },
    animationiteration: { delegate: !0, passive: !0 },
    transitionstart: { delegate: !0, passive: !0 },
    transitionend: { delegate: !0, passive: !0 },
    transitionrun: { delegate: !0, passive: !0 },
    transitioncancel: { delegate: !0, passive: !0 },
    scroll: { delegate: !1, throttleMs: 16, passive: !0 },
    resize: { target: "window", throttleMs: 16, passive: !0 },
    intersection: { delegate: !1, passive: !0 },
    orientationchange: { target: "window", passive: !0 },
    visibilitychange: { target: "document", passive: !0 },
    storage: { target: "window", passive: !0 },
    online: { target: "window", passive: !0 },
    offline: { target: "window", passive: !0 },
    hashchange: { target: "window", passive: !0 },
    popstate: { target: "window", passive: !0 },
    copy: { delegate: !0, passive: !1 },
    cut: { delegate: !0, passive: !1 },
    paste: { delegate: !0, passive: !1 },
    compositionstart: { delegate: !0, passive: !1 },
    compositionupdate: { delegate: !0, passive: !1 },
    compositionend: { delegate: !0, passive: !1 },
    beforeinput: { delegate: !0, passive: !1 },
  };
});
var Ps = O((gn) => {
  "use strict";
  Object.defineProperty(gn, "__esModule", { value: !0 });
  Object.defineProperty(gn, "PluginRuntimeBridge", {
    enumerable: !0,
    get: function () {
      return hn;
    },
  });
  var hn = class {
    intervalHandlers = new Map();
    channelSubscribers = new Map();
    registerIntervalHandler(e, t) {
      let r = this.intervalHandlers.get(e);
      r !== t &&
        (r !== void 0 &&
          console.warn(
            "IX3: registerIntervalHandler called twice. The previous handler is being replaced; verify the plugin is registered exactly once (or use a unique pluginKey per concurrent handler).",
            { pluginKey: e }
          ),
        this.intervalHandlers.set(e, t));
    }
    fireInterval(e) {
      for (let [t, r] of this.intervalHandlers)
        try {
          r(e);
        } catch (o) {
          console.error(
            "IX3: interval handler threw. Continuing with the remaining handlers. Investigate the plugin to prevent silent data drift.",
            { pluginKey: t },
            o
          );
        }
    }
    publish(e, t, r) {
      let o = this.channelSubscribers.get(e);
      if (o) {
        for (let s of o.values())
          for (let i of s.slice())
            if (!(i.element && r && i.element !== r))
              try {
                i.cb(t);
              } catch (a) {
                console.error(
                  "IX3: channel subscriber threw. Continuing with remaining subscribers.",
                  { channel: e },
                  a
                );
              }
      }
    }
    subscribe(e, t, r, o) {
      let s = this.channelSubscribers.get(t);
      s || ((s = new Map()), this.channelSubscribers.set(t, s));
      let i = s.get(e) ?? [],
        a = { element: r, cb: o };
      return (
        i.push(a),
        s.set(e, i),
        () => {
          let c = this.channelSubscribers.get(t)?.get(e);
          if (!c) return;
          let l = c.indexOf(a);
          l !== -1 && c.splice(l, 1),
            c.length === 0 &&
              (this.channelSubscribers.get(t)?.delete(e),
              this.channelSubscribers.get(t)?.size === 0 &&
                this.channelSubscribers.delete(t));
        }
      );
    }
    destroyTimeline(e) {
      for (let [t, r] of this.channelSubscribers)
        r.delete(e), r.size === 0 && this.channelSubscribers.delete(t);
    }
  };
});
var xs = O((yn) => {
  "use strict";
  Object.defineProperty(yn, "__esModule", { value: !0 });
  Object.defineProperty(yn, "RuntimeMotionDriver", {
    enumerable: !0,
    get: function () {
      return mn;
    },
  });
  var mn = class {
    env;
    constructor(e) {
      this.env = e;
    }
    hasGsap() {
      return this.env.win.gsap != null;
    }
    hasObserver() {
      return this.env.win.Observer != null;
    }
    timeline() {
      return this.env.win.gsap?.timeline() ?? null;
    }
    to(...e) {
      return this.env.win.gsap?.to(...e) ?? null;
    }
    set(...e) {
      this.env.win.gsap?.set(...e);
    }
    getProperty(...e) {
      return this.env.win.gsap?.getProperty(...e) ?? 0;
    }
    quickSetter(...e) {
      return this.env.win.gsap?.quickSetter(...e) ?? null;
    }
    quickTo(...e) {
      return this.env.win.gsap?.quickTo(...e) ?? null;
    }
    addTicker(e) {
      let t = this.env.win.gsap;
      if (t?.ticker)
        return (
          t.ticker.add(e),
          () => {
            try {
              t.ticker?.remove(e);
            } catch {}
          }
        );
      let r = this.env.win,
        o = 0,
        s = !0,
        i = () => {
          s && (e(), s && (o = r.requestAnimationFrame(i)));
        };
      return (
        (o = r.requestAnimationFrame(i)),
        () => {
          (s = !1), r.cancelAnimationFrame(o);
        }
      );
    }
    createObserver(...e) {
      return this.env.win.Observer?.create(...e) ?? null;
    }
  };
});
var mt = O((Tn) => {
  "use strict";
  Object.defineProperty(Tn, "__esModule", { value: !0 });
  function Ql(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Ql(Tn, {
    getContractContainerSelector: function () {
      return eu;
    },
    getTriggerContract: function () {
      return Jl;
    },
    registerTriggerContract: function () {
      return Zl;
    },
    resetTriggerContracts: function () {
      return tu;
    },
  });
  var gt = new Map();
  function Zl(n, e) {
    gt.set(n, e);
  }
  function Jl(n) {
    return gt.get(n);
  }
  function eu() {
    let n = "";
    return (
      gt.forEach(({ container: e }) => {
        e && (n += (n ? "," : "") + e);
      }),
      n
    );
  }
  function tu() {
    gt.clear();
  }
});
var wn = O((Sn) => {
  "use strict";
  Object.defineProperty(Sn, "__esModule", { value: !0 });
  function nu(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  nu(Sn, {
    analyzeSharedTimelineGroups: function () {
      return ou;
    },
    triggerEmitsCallbackRole: function () {
      return Au;
    },
    triggerRoutesByCallbackRole: function () {
      return qe;
    },
  });
  var vn = K(),
    bn = mt(),
    ru = 10;
  function ou(n, e, t, r, o, s) {
    let i = n.timelineIds ?? [];
    if (i.length < 2) return [];
    let a = !0,
      c = !1,
      l = 0,
      u = 0;
    for (let v of n.triggers) {
      let [T, S, _] = v;
      if (S?.controlType === vn.TimelineControlType.CONTINUOUS) return [];
      if (
        (S?.controlType !== void 0 &&
          S.controlType !== vn.TimelineControlType.STANDARD &&
          (a = !1),
        vu(T, S) && (c = !0),
        Tu(T, S))
      )
        return [];
      if (qe(T, S)) {
        let A = _ ? new Set(t(_, { trigger: v }, n)).size : 0;
        (u += A), A > 0 && l++;
      }
    }
    let d =
        a &&
        n.triggers.some(
          ([v]) => (0, bn.getTriggerContract)(v)?.ownsRoleSet === !0
        )
          ? su(
              i,
              e,
              r,
              (v) => t(v, {}, n),
              o ? (v) => o(v, n) : void 0,
              u > 1,
              s
            )
          : void 0,
      f = d ? [d] : [],
      p = new Set(d?.members);
    if (
      i.some((v) => {
        let T = e.get(v),
          S = T?.settings?.control;
        return T?.triggerMetadata?.role != null && S != null && mu.has(S);
      })
    )
      return [];
    if (c) return f;
    if (l > 1) return [];
    let g = u > 1;
    if (_u(n.triggers, t, n)) return f;
    let h = [],
      y = new Map();
    for (let v of i) {
      if (p.has(v)) continue;
      let T = e.get(v);
      if (!T || T.reuse || !T.actions?.length || Ru(T, r)) continue;
      if (o?.(T, n)) {
        let _ = T.triggerMetadata?.role ? lu(T, s) : void 0;
        if (_ !== void 0) {
          let A = y.get(_);
          A ? A.push(v) : y.set(_, [v]);
        }
        continue;
      }
      if (g) continue;
      let S = new Set();
      for (let _ of T.actions)
        if (_.targets)
          for (let A of _.targets) for (let R of t(A, {}, n)) S.add(R);
      h.push({ id: v, targets: S });
    }
    let w = [],
      b = (v) => {
        let T = v;
        for (let S = 0; S <= ru; S++) {
          let _ = e.get(T)?.reuse?.sourceTimelineId;
          if (!_) return T;
          T = _;
        }
        return T;
      },
      m = (v, T) => {
        let S = new Set(v),
          _ = new Set(),
          A = new Set(),
          R = (I) => {
            let L = I?.groupId;
            if (L != null) {
              if (_.has(L)) return !1;
              _.add(L);
            }
            let F = I?.triggerMetadata?.role;
            if (F != null) {
              if (A.has(F)) return !1;
              A.add(F);
            }
            return !0;
          };
        for (let I of v) if (!R(e.get(I))) return;
        for (let I of i) {
          if (S.has(I)) continue;
          let L = e.get(I);
          if (L?.reuse && S.has(b(I)) && !R(L)) return;
        }
        if (ks(v, e, (I) => t(I, {}, n), T)) return;
        let M = new Map(v.map((I) => [I, fu(e.get(I), r, T)])),
          C = new Map();
        for (let I of i) for (let [L, F] of M.get(I) ?? []) C.set(L, F);
        if (C.size > 0) {
          let I = v.find((F) => {
            let H = M.get(F);
            if (H.size !== C.size) return !1;
            for (let [Q, V] of H) if (C.get(Q) !== V) return !1;
            return !0;
          });
          if (!I) return;
          let L = v.indexOf(I);
          if (L > 0) {
            let [F] = v.splice(L, 1);
            v.unshift(F);
          }
        }
        w.push({ primary: v[0], members: v });
      },
      E = new Set();
    for (let v = 0; v < h.length; v++) {
      if (E.has(v)) continue;
      let T = [h[v].id],
        S = new Set(h[v].targets);
      E.add(v);
      let _ = !0;
      for (; _; ) {
        _ = !1;
        for (let A = v + 1; A < h.length; A++)
          if (!E.has(A) && Ds(S, h[A].targets)) {
            T.push(h[A].id);
            for (let R of h[A].targets) S.add(R);
            E.add(A), (_ = !0);
          }
      }
      T.length >= 2 && m(T);
    }
    for (let [v, T] of y) T.length >= 2 && m(T, v);
    return [...f, ...w];
  }
  function su(n, e, t, r, o, s = !1, i) {
    let a = [],
      c = new Set();
    for (let u of n) {
      let d = e.get(u),
        f = d?.triggerMetadata?.role;
      if (f) {
        if (c.has(f)) return;
        c.add(f), !d?.reuse && a.push(u);
      }
    }
    if (a.length < 2 || ks(a, e, r, void 0, i)) return;
    let l = iu(a, e, t, o);
    if (s) {
      let u = e.get(l.primary);
      if (!u || o?.(u) !== !0) return;
    }
    return l;
  }
  function iu(n, e, t, r) {
    let o = (a) => au(e.get(a), t),
      s = (a) => {
        let c = e.get(a);
        return c != null && r?.(c) === !0;
      },
      i = r ? n.findIndex((a) => s(a) && o(a)) : -1;
    if (
      (i < 0 && r && (i = n.findIndex(s)), i < 0 && (i = n.findIndex(o)), i > 0)
    ) {
      let [a] = n.splice(i, 1);
      n.unshift(a);
    }
    return { primary: n[0], members: n };
  }
  function au(n, e) {
    if (!n?.actions) return !1;
    let t = new Map();
    for (let r of n.actions) {
      if (!r) continue;
      let o = r.tt ?? 0,
        s = r.splitText
          ? typeof r.splitText == "string"
            ? r.splitText
            : r.splitText.type
          : "none",
        i =
          s === "none"
            ? JSON.stringify(r.targets)
            : `${JSON.stringify(r.targets)}_split_${s}`,
        a = t.get(i) ?? new Set();
      t.set(i, a);
      let c = !1;
      for (let l of Object.values(r.properties ?? {}))
        for (let u of Object.keys(l || {})) a.has(u) ? (c = !0) : a.add(u);
      if ((o === 1 || o === 2) && !c && cu(r, e)) return !0;
    }
    return !1;
  }
  function cu(n, e) {
    for (let t in n.properties) {
      let r = e(t),
        o = n.properties[t];
      if (!(!r?.createTweenConfig || !o))
        try {
          let s = r.createTweenConfig(o);
          if (Object.keys(s.from ?? {}).length > 0) return !0;
        } catch {}
    }
    return !1;
  }
  function lu(n, e) {
    if (!e || !n.actions?.length) return;
    let t;
    for (let r of n.actions) {
      if (!r.targets?.length) return;
      for (let o of r.targets) {
        let s = e(o);
        if (s === void 0) return;
        if (t === void 0) t = s;
        else if (t !== s) return;
      }
    }
    return t;
  }
  function ks(n, e, t, r, o) {
    let s = new Map();
    for (let i of n)
      for (let [a, c] of uu(e.get(i), t, r, o)) {
        let l = s.get(a);
        if (l !== void 0 && l !== c) return !0;
        s.set(a, c);
      }
    return !1;
  }
  function uu(n, e, t, r) {
    let o = [];
    for (let s of n?.actions ?? []) {
      if (!s?.splitText) continue;
      let i = typeof s.splitText == "string" ? void 0 : s.splitText.mask,
        a = i ? `mask_${i}` : "none";
      if (t !== void 0) {
        o.push([t, a]);
        continue;
      }
      for (let c of s.targets ?? []) {
        let l = e(c);
        if (l.length === 0) o.push([r?.(c) ?? JSON.stringify(c), a]);
        else for (let u of l) o.push([u, a]);
      }
    }
    return o;
  }
  function fu(n, e, t) {
    let r = new Map();
    if (!n?.actions) return r;
    let o = new Map();
    for (let s of n.actions) {
      if (!s) continue;
      let i = s.tt ?? 0,
        a = s.splitText
          ? typeof s.splitText == "string"
            ? s.splitText
            : s.splitText.type
          : "none",
        c = a === "none" ? "" : `_split_${a}`,
        l = JSON.stringify(s.targets) + c,
        u =
          s.splitText && typeof s.splitText != "string"
            ? s.splitText.mask
            : void 0,
        d = u ? `_mask_${u}` : "",
        f = o.get(l) ?? new Set();
      o.set(l, f);
      let p = !1;
      for (let g of Object.values(s.properties ?? {}))
        for (let h of Object.keys(g || {})) f.has(h) ? (p = !0) : f.add(h);
      if ((i === 1 || i === 2) && !p) {
        let g = (t === void 0 ? l : t + c) + d;
        for (let [h, y] of du(s, e)) r.set(`${g} ${h}`, y);
      }
    }
    return r;
  }
  function du(n, e) {
    let t = [];
    for (let r in n.properties) {
      let o = e(r),
        s = n.properties[r];
      if (!(!o?.createTweenConfig || !s))
        try {
          let i = o.createTweenConfig(s);
          for (let [a, c] of Object.entries(i.from ?? {}))
            t.push([a, hu(c, s)]);
        } catch {}
    }
    return t;
  }
  var pu = 0;
  function hu(n, e) {
    if (typeof n == "number" && Number.isNaN(n))
      return `NaN(${JSON.stringify(e) ?? ""})`;
    if (typeof n == "function") {
      let { legacyExpression: t } = n;
      return typeof t == "string" ? `fn(${t})` : `fn#${pu++}`;
    }
    return JSON.stringify(n) ?? "undefined";
  }
  var gu = new Set(["resume", "reverse", "reverseFlipEase", "pause", "stop"]),
    mu = new Set(["resume", "pause", "stop"]),
    yu = new Set(["togglePlayReverse", "togglePlayReverseFlipEase"]);
  function Tu(n, e) {
    if (!e) return !1;
    let t = qe(n, e),
      r = (i) => !!(i && (gu.has(i) || (!t && yu.has(i))));
    if (r(e.control)) return !0;
    let { ifTrue: o, ifFalse: s } = e.conditionalLogic ?? {};
    return r(o?.control) || r(s?.control);
  }
  function vu(n, e) {
    return !e ||
      (e.controlType !== void 0 &&
        e.controlType !== vn.TimelineControlType.STANDARD)
      ? !0
      : !(
          (e.assignedGroupId !== void 0 && e.assignedGroupId !== "") ||
          e.assignedTimelineRole ||
          qe(n, e)
        );
  }
  function bu(n, e) {
    return (
      n === En && typeof e == "object" && e !== null && e.multiTimeline === !0
    );
  }
  var En = "wf:hover",
    Eu = new Set(["wf:navbar", "wf:dropdown"]),
    Ls = new Set(["wf:focus", "wf:blur"]),
    Su = new Map([
      [En, new Set(["mouseEnter", "mouseLeave"])],
      ["wf:navbar", new Set(["open", "close"])],
      ["wf:dropdown", new Set(["open", "close"])],
    ]);
  function Ns(n) {
    return Eu.has(n) || (0, bn.getTriggerContract)(n)?.emitsRolesAlways === !0;
  }
  function qe(n, e) {
    return Ns(n) || bu(n, e?.pluginConfig);
  }
  function wu(n) {
    return typeof n?.assignedGroupId == "string" && n.assignedGroupId !== ""
      ? n.assignedGroupId
      : void 0;
  }
  function Ou(n) {
    let e = wu(n);
    return e !== void 0
      ? `group:${e}`
      : n?.assignedTimelineRole
      ? `role:${n.assignedTimelineRole}`
      : void 0;
  }
  function Fs(n, e) {
    if (n !== En) return;
    let t = e?.pluginConfig;
    if (typeof t == "object" && t !== null) {
      let r = t.eventMode;
      return r === "enter" || r === "leave" ? r : void 0;
    }
  }
  function Au(n, e, t) {
    let r = (0, bn.getTriggerContract)(n),
      o = Su.get(n);
    if (o ? !o.has(t) : r && !r.roles.includes(t)) return !1;
    if (Ns(n)) {
      let i = e?.pluginConfig,
        a = typeof i == "object" && i !== null ? i.event : void 0;
      return a === "open" || a === "close" || r?.roles.includes(a)
        ? t === a
        : !0;
    }
    let s = Fs(n, e);
    return s === "enter"
      ? t !== "mouseLeave"
      : s === "leave"
      ? t !== "mouseEnter"
      : !0;
  }
  function _u(n, e, t) {
    let r = [];
    for (let o of n) {
      let [s, i, a] = o,
        c = qe(s, i) ? `callback:${r.length}` : Ou(i);
      c !== void 0 &&
        r.push({
          route: c,
          key: s,
          eventMode: Fs(s, i),
          reactive: i.conditionalLogic != null,
          elements: a ? new Set(e(a, { trigger: o }, t)) : new Set(),
        });
    }
    for (let o = 0; o < r.length; o++)
      for (let s = o + 1; s < r.length; s++) {
        if (r[o].route === r[s].route) continue;
        let i = r[o].eventMode,
          a = r[s].eventMode,
          c = Ds(r[o].elements, r[s].elements),
          l = i !== void 0 && a !== void 0,
          u = r[o].reactive || r[s].reactive,
          d = r[o].reactive && r[s].reactive,
          f = r[o].key !== r[s].key && Ls.has(r[o].key) && Ls.has(r[s].key);
        if (c) {
          if (!(l && i !== a && !u)) return !0;
        } else if (l || f || d || Iu(r[o].elements, r[s].elements)) return !0;
      }
    return !1;
  }
  function Ds(n, e) {
    let [t, r] = n.size <= e.size ? [n, e] : [e, n];
    for (let o of t) if (r.has(o)) return !0;
    return !1;
  }
  function Iu(n, e) {
    for (let t of n)
      for (let r of e)
        if (t !== r && (t.contains(r) || r.contains(t))) return !0;
    return !1;
  }
  function Ru(n, e) {
    for (let t of n.actions ?? [])
      for (let r in t.properties) if (e(r)?.createCustomTween) return !0;
    return !1;
  }
});
var Gs = O((On) => {
  "use strict";
  Object.defineProperty(On, "__esModule", { value: !0 });
  function Mu(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Mu(On, {
    MAX_ALIAS_DEPTH: function () {
      return Bs;
    },
    resolveSourceTimelineId: function () {
      return js;
    },
    shouldFlipEaseForTimeline: function () {
      return Cu;
    },
  });
  var Vs = wn(),
    Bs = 10;
  function js(n, e) {
    let t = e;
    for (let r = 0; r <= Bs; r++) {
      let s = n.get(t)?.reuse?.sourceTimelineId;
      if (!s) return t;
      t = s;
    }
    return (
      console.warn(
        `IX3: Timeline reuse chain exceeded max depth for "${e}". Possible circular reference.`
      ),
      t
    );
  }
  function Cu(n, e, t, r) {
    let {
        getInteractionsForTimelines: o,
        getReuseAliasesForSource: s,
        timelineGroupsEnabled: i,
      } = r,
      a = js(n, t),
      c = new Set([a, ...s(a)]),
      l = !1,
      u = (f) => {
        if (f === "reverseFlipEase" || f === "togglePlayReverseFlipEase")
          l = !0;
        else if (f === "reverse" || f === "togglePlayReverse") return !0;
        return !1;
      },
      d = new Map();
    if (i) for (let f of o(c)) d.set(f.id, f);
    else
      for (let f of c) {
        let p = e(f);
        p && d.set(p.id, p);
      }
    for (let f of d.values()) {
      let p = f.timelineIds ?? [];
      for (let [g, h] of f.triggers) {
        let y = h?.assignedGroupId,
          w = (0, Vs.triggerRoutesByCallbackRole)(g, h);
        if (y === null && !w) continue;
        let b = h?.assignedTimelineRole,
          m =
            b != null
              ? p.filter((S) => n.get(S)?.triggerMetadata?.role === b)
              : null,
          E;
        if (w)
          E = p.filter((S) => {
            let _ = n.get(S)?.triggerMetadata?.role;
            return _ != null && (0, Vs.triggerEmitsCallbackRole)(g, h, _);
          });
        else if (y != null) {
          let S = p.filter((_) => n.get(_)?.groupId === y);
          if (S.length === 0) continue;
          E = S;
        } else E = m;
        let v = (S) =>
            (S != null ? [S] : p).filter(
              (A) => (E == null || E.includes(A)) && c.has(A)
            ),
          T = h?.conditionalLogic;
        if (T) {
          for (let S of [T.ifTrue, T.ifFalse])
            if (S && v(S.targetTimelineId ?? void 0).length > 0 && u(S.control))
              return !1;
        } else
          for (let S of v()) {
            let _ = n.get(S),
              A = (i ? _?.triggerMetadata?.role != null : _?.triggerMetadata)
                ? _?.settings?.control
                : h?.control;
            if (u(A)) return !1;
          }
      }
    }
    return l;
  }
});
var Rn = O((In) => {
  "use strict";
  Object.defineProperty(In, "__esModule", { value: !0 });
  function Pu(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Pu(In, {
    SplitTextManager: function () {
      return _n;
    },
    getSplitTextType: function () {
      return Us;
    },
  });
  var An = re(),
    xu = mt(),
    _n = class {
      collectTargets;
      onAutoSplit;
      onSplitExtended;
      onSplitReused;
      globalSplitRegistry;
      constructor(e, t, r, o) {
        (this.collectTargets = e),
          (this.onAutoSplit = t),
          (this.onSplitExtended = r),
          (this.onSplitReused = o),
          (this.globalSplitRegistry = new Map());
      }
      splitForActions(e, t, r, o, s, i) {
        let a = this.analyzeSplitRequirements(e, t, r, i);
        for (let [c, { types: l, masks: u }] of a)
          this.doSplitText({ type: Lu(l), mask: ku(u) }, [c], o, s);
      }
      analyzeSplitRequirements(e, t, r, o) {
        let s = new Map();
        for (let i of e) {
          let a = Us(i);
          if (a === "none") continue;
          let c = typeof i.splitText == "object" ? i.splitText.mask : void 0;
          for (let l of this.collectTargets(i, t, r, o)) {
            if (l === document.body) continue;
            let u = s.get(l) || { types: new Set(), masks: new Set() };
            s.set(l, u), u.types.add(a), c && u.masks.add(c);
          }
        }
        return s;
      }
      doSplitText(e, t, r, o) {
        try {
          let s = yt(e.type);
          for (let i of t) {
            let a = this.globalSplitRegistry.get(i);
            if (a) {
              let p = new Set(yt(a.splitTextConfig.type));
              if (s.every((h) => p.has(h))) {
                (a.owner = r),
                  p.has("lines") &&
                    (this.onSplitReused(r), (r.timeline.data.splitLines = !0));
                continue;
              }
              a.splitInstance.revert(),
                this.globalSplitRegistry.delete(i),
                (e = {
                  type: [...new Set([...p, ...s])].join(", "),
                  mask: e.mask || a.splitTextConfig.mask,
                });
            }
            let c = {
                splitInstance: void 0,
                splitTextConfig: e,
                owner: r,
                lineSplit: void 0,
              },
              l = { type: e.type, tag: "span" },
              u = yt(e.type),
              { mask: d } = e;
            if (u.includes("lines")) {
              (r.timeline.data.splitLines = !0),
                (l.linesClass = (0, An.defaultSplitClass)("line")),
                (l.autoSplit = !0);
              let p = { vars: l, width: 0 },
                g = (0, xu.getContractContainerSelector)();
              g && i.closest(g) && (c.lineSplit = p),
                (l.onSplit = (h) => {
                  (p.width = i.offsetWidth),
                    this.applySplitElementStyles(h, d),
                    this.onAutoSplit(c.owner, i);
                });
            }
            u.includes("words") &&
              (l.wordsClass = (0, An.defaultSplitClass)("word")),
              u.includes("chars") &&
                (l.charsClass = (0, An.defaultSplitClass)("letter")),
              d && (l.mask = d);
            let f = new o([i], l);
            this.applySplitElementStyles(f, d),
              (c.splitInstance = f),
              this.globalSplitRegistry.set(i, c),
              a && this.onSplitExtended(i);
          }
        } catch (s) {
          console.error("Error splitting text:", s);
        }
      }
      applySplitElementStyles(e, t) {
        let r = [
          [e.lines, "block"],
          [e.words, "inline-block"],
          [e.chars, "inline-block"],
        ];
        t && r.push([e.masks, t === "lines" ? "block" : "inline-block"]);
        for (let [o, s] of r)
          for (let i of o) {
            let { style: a } = i;
            (a.position = "relative"), (a.display = s);
          }
      }
      getSplitElements(e, t) {
        let r = [];
        for (let o of e) {
          let s = this.globalSplitRegistry.get(o);
          if (s && yt(s.splitTextConfig.type).includes(t)) {
            let a = s.splitInstance[t];
            a?.length && r.push(...a);
          }
        }
        return r.length > 0 ? r : e;
      }
      refreshLineSplits(e) {
        for (let [t, { splitInstance: r, lineSplit: o }] of this
          .globalSplitRegistry) {
          if (!o || !e.has(t)) continue;
          let s = t.offsetWidth;
          s && s !== o.width && r.split(o.vars);
        }
      }
      revertAll() {
        for (let [, e] of this.globalSplitRegistry) e.splitInstance.revert();
        this.globalSplitRegistry.clear();
      }
    };
  function Lu(n) {
    return (
      n.has("chars") && !n.has("words") && (n = new Set([...n, "words"])),
      ["lines", "words", "chars"].filter((r) => n.has(r)).join(", ")
    );
  }
  function ku(n) {
    if (n.size !== 0) {
      if (n.has("lines")) return "lines";
      if (n.has("words")) return "words";
      if (n.has("chars")) return "chars";
    }
  }
  function Us(n) {
    return n.splitText
      ? typeof n.splitText == "string"
        ? n.splitText
        : n.splitText.type
      : "none";
  }
  function yt(n) {
    return n.split(", ");
  }
});
var Cn = O((Mn) => {
  "use strict";
  Object.defineProperty(Mn, "__esModule", { value: !0 });
  function Nu(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Nu(Mn, {
    convertEaseConfigToGSAP: function () {
      return qs;
    },
    convertEaseConfigToLinear: function () {
      return Du;
    },
    isAdvancedEase: function () {
      return Vu;
    },
    isBasicEase: function () {
      return Bu;
    },
  });
  var He = re();
  function $s() {
    return {
      gsap: window.gsap,
      CustomEase: window.CustomEase,
      CustomWiggle: window.CustomWiggle,
      CustomBounce: window.CustomBounce,
    };
  }
  function qs(n, e = $s(), t) {
    return n == null
      ? "none"
      : typeof n == "number"
      ? He.EASING_NAMES[n] || "none"
      : Fu(n, e, t);
  }
  function Fu(n, e, t) {
    switch (n.type) {
      case "back":
        return `back.${n.curve}(${n.power})`;
      case "elastic":
        return `elastic.${n.curve}(${n.amplitude}, ${n.period})`;
      case "steps":
        return `steps(${n.stepCount})`;
      case "rough": {
        let {
          templateCurve: r,
          points: o,
          strength: s,
          taper: i,
          randomizePoints: a,
          clampPoints: c,
        } = n;
        return `rough({ template: ${r}, strength: ${s}, points: ${o}, taper: ${i}, randomize: ${a}, clamp: ${c} })`;
      }
      case "slowMo":
        return `slow(${n.linearRatio}, ${n.power}, ${n.yoyoMode})`;
      case "expoScale":
        return `expoScale(${n.startingScale}, ${n.endingScale}, ${n.templateCurve})`;
      case "customWiggle": {
        let { CustomWiggle: r } = e;
        return r
          ? r.create((0, He.buildCustomEaseId)("customIX3Wiggle", t), {
              wiggles: n.wiggles,
              type: n.wiggleType,
            })
          : null;
      }
      case "customBounce": {
        let { CustomBounce: r } = e;
        return r
          ? r.create((0, He.buildCustomEaseId)("customIX3Bounce", t), {
              strength: n.strength,
              endAtStart: n.endAtStart,
              squash: n.squash,
              squashID: (0, He.buildCustomEaseId)("customIX3Squash", t),
            })
          : null;
      }
      case "customEase": {
        let { CustomEase: r } = e;
        return r
          ? r.create(
              (0, He.buildCustomEaseId)("customIX3Ease", t),
              n.bezierCurve
            )
          : null;
      }
      default:
        return "none";
    }
  }
  function Du(n, e = $s(), t = 20) {
    if (n == null) return "linear";
    let r = qs(n, e);
    if (r === null) return "linear";
    if (typeof n == "object" && n.type === "steps")
      return `steps(${n.stepCount})`;
    let { gsap: o } = e;
    if (!o) return "linear";
    let s = o.parseEase(r);
    if (typeof s != "function") return "linear";
    let i = [];
    for (let a = 0; a <= t; a++) {
      let c = a / t,
        l = s(c);
      i.push({ t: Number(c.toFixed(4)), value: Number(l.toFixed(4)) });
    }
    return (
      "linear(" +
      i.map((a) => `${a.value} ${Math.round(a.t * 100)}%`).join(", ") +
      ")"
    );
  }
  function Vu(n) {
    return typeof n == "object" && n !== null;
  }
  function Bu(n) {
    return typeof n == "number";
  }
});
var Ln = O((xn) => {
  "use strict";
  Object.defineProperty(xn, "__esModule", { value: !0 });
  function ju(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  ju(xn, {
    applyEase: function () {
      return Pn;
    },
    configHasVolatileValue: function () {
      return Uu;
    },
    convertToGsapDefaults: function () {
      return $u;
    },
    getStaggerConfig: function () {
      return zs;
    },
    isVolatileGsapValue: function () {
      return Hs;
    },
  });
  var Te = re(),
    Gu = Cn();
  function Hs(n) {
    return (
      typeof n == "function" ||
      (typeof n == "string" &&
        (n.startsWith("+=") || n.startsWith("-=") || n.startsWith("random(")))
    );
  }
  function Uu(n) {
    for (let e of [n.to, n.from])
      if (e) {
        for (let t in e) if (Hs(e[t])) return !0;
      }
    return !1;
  }
  function Pn(n, e, t) {
    let r = (0, Gu.convertEaseConfigToGSAP)(e, void 0, t);
    r != null && (n.ease = r);
  }
  var zs = (n, e) => {
    if (!n) return;
    let { ease: t, amount: r, from: o, grid: s, axis: i, each: a } = n,
      c = {};
    return (
      r != null && (c.amount = (0, Te.toSeconds)(r)),
      a != null && (c.each = (0, Te.toSeconds)(a)),
      o != null && (c.from = o),
      s != null && (c.grid = s),
      i != null && (c.axis = i),
      t != null && Pn(c, t, e),
      c
    );
  };
  function $u(n, e) {
    let t = {},
      r = e ? (0, Te.buildEaseContextId)(e, "defaults") : void 0,
      o = e ? (0, Te.buildEaseContextId)(e, "defaults-stagger") : void 0;
    if (
      (n.duration != null && (t.duration = (0, Te.toSeconds)(n.duration)),
      n.ease != null && Pn(t, n.ease, r),
      n.delay != null &&
        (t.delay =
          typeof n.delay == "number" ? n.delay : (0, Te.toSeconds)(n.delay)),
      n.repeat != null && (t.repeat = n.repeat),
      n.repeatDelay != null &&
        (t.repeatDelay = (0, Te.toSeconds)(n.repeatDelay)),
      n.stagger != null)
    ) {
      let s = zs(n.stagger, o);
      s && (t.stagger = s);
    }
    return n.yoyo != null && (t.yoyo = n.yoyo), t;
  }
});
var Zs = O((Nn) => {
  "use strict";
  Object.defineProperty(Nn, "__esModule", { value: !0 });
  Object.defineProperty(Nn, "ScrollMarkerFocusManager", {
    enumerable: !0,
    get: function () {
      return kn;
    },
  });
  var qu =
      ".gsap-marker-start,.gsap-marker-end,.gsap-marker-scroller-start,.gsap-marker-scroller-end",
    Xs = "wf-ix3-marker-focus",
    Qs = "wf-ix3-marker-owned",
    Ws = "wf-ix3-marker-focus-style",
    Ks = "marker-",
    Hu = `.${Qs}{opacity:.4;pointer-events:auto!important;transition:opacity .15s ease;}.${Xs}{opacity:1!important;}`;
  function Ys(n) {
    for (let e of Array.from(n.classList))
      if (e.startsWith(Ks)) return e.slice(Ks.length);
    return null;
  }
  var kn = class {
    env;
    setsByStId;
    orderedStIds;
    stickyIId;
    hoverIId;
    stickyPinned;
    initialized;
    styleEl;
    constructor(e) {
      (this.env = e),
        (this.setsByStId = new Map()),
        (this.orderedStIds = []),
        (this.stickyIId = null),
        (this.hoverIId = null),
        (this.stickyPinned = !1),
        (this.initialized = !1),
        (this.styleEl = null),
        (this.onMouseOver = (t) => {
          let r = this.interactionForTarget(t.target);
          r != null && ((this.hoverIId = r), this.applyFocus());
        }),
        (this.onMouseOut = (t) => {
          let r = t.relatedTarget;
          this.interactionForTarget(r) == null &&
            this.hoverIId != null &&
            ((this.hoverIId = null), this.applyFocus());
        }),
        (this.onClick = (t) => {
          let r = this.interactionForTarget(t.target);
          r != null &&
            (t.stopPropagation(),
            (this.stickyIId = r),
            (this.stickyPinned = !0),
            this.applyFocus());
        }),
        (this.onRefresh = () => {
          this.applyFocus();
        });
    }
    register(e, t) {
      this.setsByStId.has(e) || this.orderedStIds.push(e),
        this.setsByStId.set(e, t),
        this.initialized || this.init(),
        this.stickyPinned || (this.stickyIId = this.computeDefaultSticky()),
        this.applyFocus();
    }
    unregister(e) {
      if (this.setsByStId.has(e)) {
        if (
          (this.setsByStId.delete(e),
          (this.orderedStIds = this.orderedStIds.filter((t) => t !== e)),
          this.setsByStId.size === 0)
        ) {
          this.destroy();
          return;
        }
        this.stickyPinned
          ? this.stickyIId != null &&
            !this.hasInteraction(this.stickyIId) &&
            ((this.stickyPinned = !1),
            (this.stickyIId = this.computeDefaultSticky()))
          : (this.stickyIId = this.computeDefaultSticky()),
          this.hoverIId != null &&
            !this.hasInteraction(this.hoverIId) &&
            (this.hoverIId = null),
          this.applyFocus();
      }
    }
    destroy() {
      if (this.initialized) {
        let { doc: e } = this.env;
        e.removeEventListener("mouseover", this.onMouseOver, !0),
          e.removeEventListener("mouseout", this.onMouseOut, !0),
          e.removeEventListener("click", this.onClick, !0),
          this.env.win.ScrollTrigger?.removeEventListener?.(
            "refresh",
            this.onRefresh
          ),
          this.styleEl?.remove(),
          (this.styleEl = null);
      }
      this.setsByStId.clear(),
        (this.orderedStIds = []),
        (this.stickyIId = null),
        (this.hoverIId = null),
        (this.stickyPinned = !1),
        (this.initialized = !1);
    }
    init() {
      let { doc: e } = this.env,
        t = e.getElementById(Ws);
      if (t?.tagName === "STYLE") this.styleEl = t;
      else {
        let r = e.createElement("style");
        (r.id = Ws),
          (r.textContent = Hu),
          (e.head || e.documentElement).appendChild(r),
          (this.styleEl = r);
      }
      e.addEventListener("mouseover", this.onMouseOver, !0),
        e.addEventListener("mouseout", this.onMouseOut, !0),
        e.addEventListener("click", this.onClick, !0),
        this.env.win.ScrollTrigger?.addEventListener?.(
          "refresh",
          this.onRefresh
        ),
        (this.initialized = !0);
    }
    get focusedIId() {
      return this.hoverIId ?? this.stickyIId;
    }
    hasInteraction(e) {
      for (let t of this.setsByStId.values()) if (t === e) return !0;
      return !1;
    }
    computeDefaultSticky() {
      let e = this.env.win.__wf_ix3_marker_focus;
      if (e != null && this.hasInteraction(e)) return e;
      let t = this.orderedStIds[0];
      return t != null ? this.setsByStId.get(t) ?? null : null;
    }
    reapplyFocus() {
      this.applyFocus();
    }
    applyFocus() {
      if (!this.initialized) return;
      let e = this.focusedIId,
        t = this.env.doc.querySelectorAll(qu);
      for (let r of Array.from(t)) {
        let o = Ys(r),
          s = o != null ? this.setsByStId.get(o) : void 0;
        r.classList.toggle(Qs, s != null),
          r.classList.toggle(Xs, s != null && s === e);
      }
    }
    interactionForTarget(e) {
      if (!(e instanceof Element)) return null;
      let t = Ys(e);
      return t == null ? null : this.setsByStId.get(t) ?? null;
    }
    onMouseOver;
    onMouseOut;
    onClick;
    onRefresh;
  };
});
var Dn = O((Fn) => {
  "use strict";
  Object.defineProperty(Fn, "__esModule", { value: !0 });
  function zu(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  zu(Fn, {
    createSharedOutOfViewReset: function () {
      return Ku;
    },
    setupOutOfViewReset: function () {
      return Wu;
    },
  });
  function Wu(n, e, t, r, o) {
    let s = n.outOfViewReset;
    if (!s || s === "none") return;
    let i = t.IntersectionObserver;
    if (!i) return;
    let a = n.horizontal || !1,
      c = null,
      l = new i((u) => {
        for (let d of u) {
          let f = d.boundingClientRect,
            p = a ? f.left : f.top,
            g = c;
          (c = p),
            !d.isIntersecting &&
              (ei(f, a, t) ||
                (r.totalProgress() === 0 && r.paused()) ||
                (ti(s, p, g) && r.pause(0)));
        }
      });
    l.observe(e), o(() => l.disconnect());
  }
  function ei(n, e, t) {
    return e
      ? n.right > 0 && n.left < t.innerWidth
      : n.bottom > 0 && n.top < t.innerHeight;
  }
  function ti(n, e, t) {
    if (n === "both") return !0;
    if (t === null) return !1;
    let r = e > t,
      o = e < t;
    return (n === "scrollingDown" && o) || (n === "scrollingUp" && r);
  }
  function Ku(n, e, t) {
    let r = n.outOfViewReset;
    if (!r || r === "none") return null;
    let o = e.IntersectionObserver;
    if (!o) return null;
    let s = n.horizontal || !1,
      i = new Map(),
      a = new o((c) => {
        for (let l of c) {
          let u = l.target,
            d = i.get(u);
          if (!d) continue;
          let f = l.boundingClientRect,
            p = s ? f.left : f.top,
            g = d.lastPos;
          if (((d.lastPos = p), l.isIntersecting)) {
            d.crossAxisClipped = !1;
            continue;
          }
          let h = ei(f, s, e);
          if (((d.crossAxisClipped = h), h)) {
            !d.timeline.paused() &&
              Js(u, d.timeline) &&
              (d.timeline.reversed() === !0
                ? d.timeline.progress() > 0 && d.timeline.progress(0)
                : d.timeline.progress() < 1 && d.timeline.progress(1));
            continue;
          }
          ti(r, p, g) &&
            (t(u),
            !(d.timeline.totalProgress() === 0 && d.timeline.paused()) &&
              d.timeline.pause(0));
        }
      });
    return {
      observe: (c, l) => {
        i.set(c, { timeline: l, lastPos: null, crossAxisClipped: !1 }),
          a.observe(c);
      },
      unobserve: (c) => {
        a.unobserve(c), i.delete(c), i.size === 0 && a.disconnect();
      },
      isCrossAxisClipped: (c) => {
        let l = i.get(c);
        return l?.crossAxisClipped === !0 && Js(c, l.timeline);
      },
    };
  }
  function Js(n, e) {
    for (let t of e.getChildren(!0, !0, !1))
      for (let r of t.targets()) {
        let o = r;
        if (o?.nodeType !== 1 || !n.contains(o)) return !1;
      }
    return !0;
  }
});
var ni = O((Vn) => {
  "use strict";
  Object.defineProperty(Vn, "__esModule", { value: !0 });
  Object.defineProperty(Vn, "wireScrollDirection", {
    enumerable: !0,
    get: function () {
      return Yu;
    },
  });
  function Yu(n, e, t, r, o, s = !1) {
    r && (r.pause(), r.revert({ kill: !1 }), r.clear());
    let i = (f, p) => {
        p.pause(), p.clear(), !f.isActive() && (o?.(f), f.play(0));
      },
      a = {
        down: () => {
          if (r) return i(t, r);
          s && t.progress() === 0 && t.invalidate(), t.play();
        },
        up: () => (r ? i(r, t) : t.reverse()),
      },
      c = null,
      l = (f) => {
        f !== c && ((c = f), a[f]());
      },
      u = () => l("down"),
      d = () => l("up");
    if (((n.onEnter = u), e.directionEdgesOnly)) {
      n.onEnterBack = d;
      return;
    }
    (n.onLeave = u),
      (n.onEnterBack = d),
      (n.onLeaveBack = d),
      (n.onUpdate = (f) => l(f.direction > 0 ? "down" : "up"));
  }
});
var jn = O((Bn) => {
  "use strict";
  Object.defineProperty(Bn, "__esModule", { value: !0 });
  function Xu(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Xu(Bn, {
    createToggleActionHandlers: function () {
      return Qu;
    },
    makeScrollActionHandler: function () {
      return ze;
    },
  });
  function ze(n, e) {
    let { timeline: t, hasVolatileValues: r } = e;
    return () => {
      if (n !== void 0)
        switch (n) {
          case "play":
            r && t.progress() === 0 && t.invalidate(), t.play();
            break;
          case "pause":
            t.pause();
            break;
          case "resume":
            r && t.progress() === 0 && t.invalidate(), t.resume();
            break;
          case "reverse":
            t.reverse();
            break;
          case "restart":
            r && t.invalidate(), t.restart();
            break;
          case "reset":
            t.pause(0);
            break;
          case "complete":
            r && t.progress() === 0 && t.invalidate(), t.progress(1);
            break;
          case "none":
            break;
          default: {
            let o = n;
            break;
          }
        }
    };
  }
  function Qu(n, e) {
    let [t, r, o, s] = n,
      i = {};
    return (
      t !== "none" && (i.onEnter = ze(t, e)),
      r !== "none" && (i.onLeave = ze(r, e)),
      o !== "none" && (i.onEnterBack = ze(o, e)),
      s !== "none" && (i.onLeaveBack = ze(s, e)),
      i
    );
  }
});
var oi = O((Un) => {
  "use strict";
  Object.defineProperty(Un, "__esModule", { value: !0 });
  function Zu(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Zu(Un, {
    buildGSAPConfig: function () {
      return sf;
    },
    composeScrollPosition: function () {
      return Gn;
    },
    hasBatchStagger: function () {
      return nf;
    },
  });
  var We = re(),
    Ju = Dn(),
    ef = ni(),
    tf = jn();
  function nf(n) {
    return n
      ? ((0, We.toSeconds)(n.amount) ?? 0) > 0 ||
          ((0, We.toSeconds)(n.each) ?? 0) > 0
      : !1;
  }
  function rf(n) {
    let e = parseFloat(n.getComputedStyle(n.document.documentElement).fontSize);
    return {
      vh: n.innerHeight / 100,
      vw: n.innerWidth / 100,
      rem: e || We.DEFAULT_ROOT_FONT_SIZE_PX,
    };
  }
  function Gn(n, e, t) {
    let r = (o) => (e ? `clamp(${o})` : o);
    return (0, We.hasResolvableScrollUnit)(n)
      ? () => r((0, We.resolveScrollUnits)(n, rf(t)))
      : r(n);
  }
  function ri(n, e, t) {
    return t ? `clamp(${n})` : n || e;
  }
  function of(n, e, t, r) {
    let o = {},
      s = (i) =>
        i && (i === document.body || (!r && i.parentElement === document.body));
    if (n.pin !== void 0) {
      if (typeof n.pin == "boolean") n.pin && !s(e) && (o.pin = n.pin);
      else {
        let i = t(n.pin, { triggerElement: e });
        i.length > 0 && !s(i[0]) && (o.pin = i[0]);
      }
      r &&
        o.pin !== void 0 &&
        ((o.anticipatePin = 0),
        (o.pinReparent = !1),
        (o.pinSpacing = n.pinSpacing !== !1));
    }
    if (n.endTrigger) {
      let i = t(n.endTrigger, { triggerElement: e });
      i.length > 0 && (o.endTrigger = i[0]);
    }
    if (n.scroller) {
      let i = t(n.scroller, { triggerElement: e });
      i.length > 0 ? (o.scroller = i[0]) : (o.scroller = window);
    }
    return o;
  }
  function sf(n, e, t, r, o, s = !1, i, a, c, l) {
    let u = n.split === !0,
      d = of(n, e, o, u),
      f = [
        n.enter || "none",
        n.leave || "none",
        n.enterBack || "none",
        n.leaveBack || "none",
      ],
      p = {
        trigger: e,
        markers: n.showMarkers ?? !1,
        start: u
          ? Gn(n.start || "top bottom", n.clamp, i)
          : ri(n.start, "top bottom", n.clamp),
        end: u
          ? Gn(n.end || "bottom top", n.clamp, i)
          : ri(n.end, "bottom top", n.clamp),
        scrub: n.scrub ?? !1,
        horizontal: n.horizontal || !1,
        toggleActions: f.join(" "),
        id: t,
        ...d,
      };
    if (p.scrub !== !1) p.animation = r;
    else {
      if (u && n.scrollDirection)
        return (0, ef.wireScrollDirection)(p, n, r, c, l, s), p;
      let g = { timeline: r, hasVolatileValues: s },
        h = (0, tf.createToggleActionHandlers)(f, g);
      Object.assign(p, h), u && (0, Ju.setupOutOfViewReset)(n, e, i, r, a);
    }
    return p;
  }
});
var ii = O((Hn) => {
  "use strict";
  Object.defineProperty(Hn, "__esModule", { value: !0 });
  Object.defineProperty(Hn, "ScrollController", {
    enumerable: !0,
    get: function () {
      return qn;
    },
  });
  var af = re(),
    cf = Zs(),
    lf = Rn(),
    uf = Ln(),
    Tt = oi(),
    ff = Dn(),
    df = jn(),
    qn = class {
      env;
      host;
      scrollTriggers;
      scrollTriggerDisposers;
      markerFocus;
      constructor(e, t) {
        (this.env = e),
          (this.host = t),
          (this.scrollTriggers = new Map()),
          (this.scrollTriggerDisposers = new Map()),
          (this.markerFocus = new cf.ScrollMarkerFocusManager(e));
      }
      setupScrollControl(e, t, r, o, s) {
        if (typeof this.env.win.ScrollTrigger > "u") {
          console.warn("ScrollTrigger plugin is not available.");
          return;
        }
        let i = si(e, t, o);
        this.cleanupScrollTrigger(i);
        let a = this.host.getTimeline(e, o);
        if (!a) {
          console.warn(`Timeline ${e} not found`);
          return;
        }
        let c = s ? this.host.getTimeline(s, o) ?? void 0 : void 0,
          l = (0, Tt.buildGSAPConfig)(
            r,
            o,
            i,
            a,
            this.host.resolveFn,
            this.host.getSubOrNull(e, o)?.hasVolatileValues ?? !1,
            this.env.win,
            (d) => this.addDisposer(i, d),
            c,
            c && ((d) => this.host.rebuildGroup(d === c ? s : e, o))
          ),
          u =
            l.animation === void 0 &&
            r.split === !0 &&
            r.scrollDirection !== void 0;
        u && s && c && this.host.drainGroup(s, o);
        try {
          let d = this.env.win.ScrollTrigger.create(l);
          this.scrollTriggers.set(i, d),
            r.showMarkers && this.markerFocus.register(i, t);
          let f = this.host.getSub(e, o);
          $n(f, i);
          let p = s ? this.host.getSubOrNull(s, o) : void 0;
          p &&
            ($n(p, i),
            p.scrollTriggerConfigs || (p.scrollTriggerConfigs = new Map())),
            f.scrollTriggerConfigs || (f.scrollTriggerConfigs = new Map()),
            u || f.scrollTriggerConfigs.set(i, l);
        } catch (d) {
          console.error("Failed to create ScrollTrigger:", d),
            this.cleanupScrollTrigger(i);
        }
      }
      setupScrollDirectionPair(e, t, r, o, s) {
        let a = this.host.timelineDefs.get(this.host.resolveAlias(t))?.actions
          ?.length
          ? t
          : void 0;
        for (let c of s) this.setupScrollControl(e, r, o, c, a);
      }
      setupScrollControls(e, t, r, o) {
        if (
          (this.maybePromoteReanchoredTimeline(e, r, o),
          this.shouldBatchScrollReveal(e, r, o))
        )
          this.setupScrollBatch(e, t, r, o);
        else for (let s of o) this.setupScrollControl(e, t, r, s);
      }
      shouldBatchScrollReveal(e, t, r) {
        return (
          this.passesScrollBatchGuards(t, r) &&
          this.host.isDynamic(this.host.resolveAlias(e))
        );
      }
      passesScrollBatchGuards(e, t) {
        return !(
          (e.scrub ?? !1) !== !1 ||
          !(0, Tt.hasBatchStagger)(e.stagger) ||
          t.length <= 1 ||
          typeof this.env.win.ScrollTrigger?.batch != "function" ||
          e.pin ||
          e.endTrigger ||
          e.scroller ||
          e.scrollDirection
        );
      }
      maybePromoteReanchoredTimeline(e, t, r) {
        let o = this.host.resolveAlias(e);
        this.host.isReanchored(o) ||
          this.host.isDynamic(o) ||
          (this.passesScrollBatchGuards(t, r) &&
            (this.host.getInteractionForTimeline(o)?.triggers?.length !== 1 ||
              this.host.hasAlias(o) ||
              this.host.hasForeignOwner(o) ||
              (this.isReanchorEligible(o, r) &&
                this.host.promoteToPerElement(o))));
      }
      isReanchorEligible(e, t) {
        let r = this.host.timelineDefs.get(e);
        if (!r?.actions?.length) return !1;
        let o = this.host.getInteractionForTimeline(e),
          s = new Map(),
          i = new Set(t),
          a = !1;
        for (let c of r.actions) {
          if (!c.targets?.length || (0, lf.getSplitTextType)(c) === "lines")
            return !1;
          for (let l of c.targets) {
            a = !0;
            let u = l.length === 3 ? l[2] : void 0;
            if (
              !u ||
              u.relationship === "none" ||
              !u.filterBy ||
              u.firstMatchOnly
            )
              return !1;
            let d = this.host.resolveFn(u.filterBy, {}, o);
            if (!d.length) return !1;
            let f = new Set(d);
            if (f.size !== i.size || !t.every((p) => f.has(p))) return !1;
            for (let p of t) {
              let g = this.host.resolveFn(
                l,
                { triggerElement: p, anchorFilterToTrigger: !0 },
                o
              );
              for (let h of g) {
                let y = s.get(h);
                if (y && y !== p) return !1;
                s.set(h, p);
              }
            }
          }
        }
        return a;
      }
      setupScrollBatch(e, t, r, o) {
        let s = this.env.win,
          i = s.ScrollTrigger,
          a = s.gsap;
        if (typeof i?.batch != "function" || !a) {
          for (let T of o) this.setupScrollControl(e, t, r, T);
          return;
        }
        i.register?.(a);
        let c = (0, uf.getStaggerConfig)(
            r.stagger,
            (0, af.buildEaseContextId)(`${e}-${t}-batch`, "stagger")
          ),
          [l, u, d, f] = [
            r.enter || "none",
            r.leave || "none",
            r.enterBack || "none",
            r.leaveBack || "none",
          ],
          p = new Map(),
          g = new Map(),
          h = (T) => {
            g.get(T)?.kill(), g.delete(T);
          },
          y = new Set(),
          w = (0, ff.createSharedOutOfViewReset)(r, s, h);
        for (let T of o) {
          let S = si(e, t, T);
          this.cleanupScrollTrigger(S), p.set(T, S);
          let _ = this.host.getTimeline(e, T);
          this.addDisposer(S, () => {
            y.add(T), h(T);
          }),
            _ &&
              w &&
              (w.observe(T, _), this.addDisposer(S, () => w.unobserve(T)));
        }
        let b = (T, S) => {
            if (S === "none") return;
            let _ = this.host.getTimeline(e, T);
            if (!_) return;
            let A = this.host.getSubOrNull(e, T)?.hasVolatileValues ?? !1;
            (0, df.makeScrollActionHandler)(S, {
              timeline: _,
              hasVolatileValues: A,
            })();
          },
          m = (T) => {
            let S = this.host.getTimeline(e, T);
            !S ||
              S.progress() >= 1 ||
              (S.reversed() && S.reversed(!1), b(T, "complete"));
          },
          E = (T, S, _ = !1) => {
            let A = T.filter((I) => !y.has(I));
            if (A.length === 0) return;
            let R = [],
              M = 1 / 0,
              C = c ? a.utils.distribute(c) : void 0;
            A.forEach((I, L) => {
              if ((h(I), S === "none")) return;
              if (_ && S === "play" && w?.isCrossAxisClipped(I)) {
                m(I);
                return;
              }
              let F = C ? C(L, I, A) : 0;
              F < M && (M = F), R.push({ el: I, offset: F });
            });
            for (let { el: I, offset: L } of R) {
              let F = L - M;
              if (F > 0) {
                let H = a.delayedCall(F, () => {
                  if ((g.delete(I), S === "play" && w?.isCrossAxisClipped(I))) {
                    m(I);
                    return;
                  }
                  b(I, S);
                });
                g.set(I, H);
              } else b(I, S);
            }
          },
          v = {
            start: (0, Tt.composeScrollPosition)(
              r.start || "top bottom",
              r.clamp,
              this.env.win
            ),
            end: (0, Tt.composeScrollPosition)(
              r.end || "bottom top",
              r.clamp,
              this.env.win
            ),
            horizontal: r.horizontal || !1,
            onEnter: (T) => E(T, l, !0),
          };
        d !== "none" && (v.onEnterBack = (T) => E(T, d, !0)),
          u !== "none" && (v.onLeave = (T) => E(T, u)),
          f !== "none" && (v.onLeaveBack = (T) => E(T, f));
        try {
          let T = i.batch(o, v);
          for (let A of T) {
            let R = A.trigger;
            if (!R) continue;
            let M = p.get(R);
            if (!M) continue;
            this.scrollTriggers.set(M, A);
            let C = this.host.getSub(e, R);
            C && $n(C, M);
          }
          let S = o[0],
            _ = S ? p.get(S) : void 0;
          if (r.showMarkers && S && _) {
            let A = `${_}_markers`,
              R = {
                trigger: S,
                start: v.start,
                end: v.end,
                horizontal: v.horizontal,
                markers: !0,
                id: A,
              },
              M = i.create(R);
            this.scrollTriggers.set(A, M),
              this.markerFocus.register(A, t),
              this.addDisposer(_, () => {
                M.kill(),
                  this.scrollTriggers.delete(A),
                  this.markerFocus.unregister(A);
              });
          }
        } catch (T) {
          console.error("Failed to create ScrollTrigger batch:", T);
          for (let S of p.values()) this.cleanupScrollTrigger(S);
        }
      }
      rebindScrollTriggers(e) {
        if (!(!e.scrollTriggerIds || !e.scrollTriggerConfigs))
          for (let t of e.scrollTriggerIds) {
            let r = this.scrollTriggers.get(t),
              o = e.scrollTriggerConfigs.get(t);
            if (r && o) {
              let s = { ...o, animation: e.timeline };
              if ((r.kill(), this.env.win.ScrollTrigger)) {
                let i = this.env.win.ScrollTrigger.create(s);
                this.scrollTriggers.set(t, i), this.markerFocus.reapplyFocus();
              }
            }
          }
      }
      cleanupSubScrollTriggers(e) {
        if (e.scrollTriggerIds) {
          for (let t of e.scrollTriggerIds) this.cleanupScrollTrigger(t);
          e.scrollTriggerIds.clear();
        }
        e.scrollTriggerConfigs?.clear();
      }
      cleanupScrollTrigger(e) {
        this.markerFocus.unregister(e);
        let t = this.scrollTriggers.get(e);
        t && (t.kill(), this.scrollTriggers.delete(e));
        let r = this.scrollTriggerDisposers.get(e);
        if (r) {
          for (let o of r) o();
          this.scrollTriggerDisposers.delete(e);
        }
      }
      addDisposer(e, t) {
        let r = this.scrollTriggerDisposers.get(e);
        r || ((r = new Set()), this.scrollTriggerDisposers.set(e, r)), r.add(t);
      }
      getScrollTriggers() {
        return this.scrollTriggers;
      }
      releaseScrollTrigger(e) {
        this.cleanupScrollTrigger(e);
      }
      destroyMarkerFocus() {
        this.markerFocus.destroy();
      }
    };
  function si(n, e, t) {
    return `st_${n}_${e}_${t.id || window.crypto.randomUUID().slice(0, 8)}`;
  }
  function $n(n, e) {
    n.scrollTriggerIds || (n.scrollTriggerIds = new Set()),
      n.scrollTriggerIds.add(e);
  }
});
var li = O((Kn) => {
  "use strict";
  Object.defineProperty(Kn, "__esModule", { value: !0 });
  Object.defineProperty(Kn, "AnimationCoordinator", {
    enumerable: !0,
    get: function () {
      return Wn;
    },
  });
  var vt = K(),
    Ce = re(),
    pf = Ps(),
    hf = xs(),
    zn = Gs(),
    ai = Rn(),
    Ke = Ln(),
    gf = ii(),
    Wn = class {
      timelineDefs;
      getHandler;
      getTargetResolver;
      resolveFn;
      getInteractionForTimeline;
      getInteractionsForTimelines;
      env;
      subs;
      dynamicFlags;
      reanchoredTimelines;
      causeTriggers;
      cleanupFns;
      scroll;
      aliases;
      flipEaseBySource;
      pluginRuntimeBridge;
      animation;
      sharedGroups;
      rewindSharedRefire;
      timelineGroupsEnabled;
      resolveAlias(e, t = 0) {
        if (t > zn.MAX_ALIAS_DEPTH)
          return (
            console.warn(
              `IX3: Timeline alias chain exceeded max depth for "${e}". Possible circular reference.`
            ),
            e
          );
        let r = this.aliases.get(e);
        return r ? this.resolveAlias(r, t + 1) : e;
      }
      reuseAliasIndex;
      invalidateReuseAliasIndex() {
        this.reuseAliasIndex = null;
      }
      buildReuseAliasIndex() {
        let e = new Map();
        for (let [t] of this.timelineDefs) {
          let r = this.resolveSourceTimelineId(t);
          if (r === t) continue;
          let o = e.get(r);
          o ? o.push(t) : e.set(r, [t]);
        }
        return e;
      }
      getReuseAliasesForSource(e) {
        return (
          this.reuseAliasIndex ||
            (this.reuseAliasIndex = this.buildReuseAliasIndex()),
          this.reuseAliasIndex.get(e) ?? []
        );
      }
      hasAlias(e) {
        if (this.getReuseAliasesForSource(e).length > 0) return !0;
        for (let t of this.aliases.values()) if (t === e) return !0;
        return !1;
      }
      shouldFlipEaseForTimeline(e) {
        return (0, zn.shouldFlipEaseForTimeline)(
          this.timelineDefs,
          this.getInteractionForTimeline,
          e,
          {
            getInteractionsForTimelines: this.getInteractionsForTimelines,
            getReuseAliasesForSource: (t) => this.getReuseAliasesForSource(t),
            timelineGroupsEnabled: this.timelineGroupsEnabled,
          }
        );
      }
      recomputeFlipEaseForSource(e) {
        let t = this.resolveSourceTimelineId(e),
          r = this.subs.get(t);
        if (!r) return;
        let o = this.shouldFlipEaseForTimeline(t);
        if (o !== this.flipEaseBySource.get(t)) {
          this.flipEaseBySource.set(t, o);
          for (let s of r.values()) this.scheduleRebuild(s);
        }
      }
      resolveSourceTimelineId(e) {
        return (0, zn.resolveSourceTimelineId)(this.timelineDefs, e);
      }
      splitText;
      timelineTargetsCache;
      constructor(e, t, r, o, s, i, a) {
        (this.timelineDefs = e),
          (this.getHandler = t),
          (this.getTargetResolver = r),
          (this.resolveFn = o),
          (this.getInteractionForTimeline = s),
          (this.getInteractionsForTimelines = i),
          (this.env = a),
          (this.subs = new Map()),
          (this.dynamicFlags = new Map()),
          (this.reanchoredTimelines = new Set()),
          (this.causeTriggers = new Map()),
          (this.cleanupFns = new Map()),
          (this.aliases = new Map()),
          (this.flipEaseBySource = new Map()),
          (this.pluginRuntimeBridge = new pf.PluginRuntimeBridge()),
          (this.sharedGroups = new Map()),
          (this.rewindSharedRefire = !1),
          (this.timelineGroupsEnabled = !1),
          (this.reuseAliasIndex = null),
          (this.splitText = new ai.SplitTextManager(
            (c, l, u, d) => this.collectTargets(c, l, u, d),
            (c, l) => {
              c.rebuildState !== "init"
                ? this.scheduleRebuildForElement(l)
                : (c.rebuildState = "idle");
            },
            (c) => this.scheduleRebuildForElement(c),
            (c) => {
              c.rebuildState = "idle";
            }
          )),
          (this.timelineTargetsCache = new WeakMap()),
          (this.animation = new hf.RuntimeMotionDriver(a)),
          (this.scroll = new gf.ScrollController(a, {
            timelineDefs: e,
            resolveFn: o,
            getInteractionForTimeline: s,
            resolveAlias: (c) => this.resolveAlias(c),
            getTimeline: (c, l) => this.getTimeline(c, l),
            getSub: (c, l) => this.getSub(c, l),
            getSubOrNull: (c, l) => this.getSubOrNull(c, l),
            isDynamic: (c) => !!this.dynamicFlags.get(c),
            isReanchored: (c) => this.reanchoredTimelines.has(c),
            hasAlias: (c) => this.hasAlias(c),
            hasForeignOwner: (c) =>
              this.getInteractionsForTimelines(new Set([c])).length > 1,
            promoteToPerElement: (c) => this.promoteToPerElement(c),
            rebuildGroup: (c, l) => this.rebuildScrollDirectionGroup(c, l),
            drainGroup: (c, l) => oe(this.getSubOrNull(c, l)?.cleanupFns),
          }));
      }
      registerSharedGroup(e, t) {
        if (t.length < 2) return;
        let r = new Set();
        for (let s of t) {
          let i = this.sharedGroups.get(s);
          i && r.add(i);
        }
        if (r.size > 0) {
          for (let s of r) this.dissolveSharedGroup(s);
          return;
        }
        let o = { primary: e };
        for (let s of t)
          this.sharedGroups.set(s, o), s !== e && this.aliases.set(s, e);
      }
      dissolveSharedGroupForTimeline(e) {
        let t = this.sharedGroups.get(e);
        return t ? this.dissolveSharedGroup(t) : [];
      }
      dissolveSharedGroup(e) {
        let t = [];
        for (let [c, l] of this.sharedGroups) l === e && t.push(c);
        let r = t.indexOf(e.primary);
        r >= 0 && t.push(...t.splice(r, 1));
        let o = [],
          s = this.subs.get(e.primary);
        if (s)
          for (let [c, l] of s) {
            let u = l.timeline.totalProgress(),
              d = l.timeline.paused() === !0,
              f = u <= 0 && d,
              p = l.timeline.timeScale();
            o.push({
              id: l.timelineId,
              el: c,
              progress: u,
              reversed: l.timeline.reversed() === !0,
              paused: d,
              timeScale: typeof p == "number" && p !== 0 ? Math.abs(p) : 1,
              controlTypes: l.controlTypes,
              owningInteraction: l.owningInteraction,
              dormant: f,
            });
          }
        for (let c of t)
          this.sharedGroups.delete(c),
            this.aliases.get(c) === e.primary && this.aliases.delete(c);
        let i = [];
        for (let c of t) {
          let l = this.getInteractionForTimeline(c);
          l &&
            (this.createTimeline(c, l, { revertGlobalSplits: !1 }), i.push(c));
        }
        for (let { el: c, controlTypes: l, owningInteraction: u } of o)
          if (c != null)
            for (let d of t) {
              if (this.dynamicFlags.get(d) !== !0) continue;
              let f = this.ensureSubs(d);
              if (f.has(c)) continue;
              let p = this.buildSubTimeline(d, c, l, u);
              p && f.set(c, p);
            }
        let a = new Set(i);
        for (let {
          id: c,
          el: l,
          progress: u,
          reversed: d,
          paused: f,
          timeScale: p,
          dormant: g,
        } of o) {
          if (g) continue;
          let h = this.getSubOrNull(c, l)?.timeline;
          h &&
            (h.timeScale(p),
            h.reversed(d),
            h.totalProgress(u),
            a.add(c),
            !f && (d ? h.reverse() : h.play()));
        }
        return [...a];
      }
      createTimeline(e, t, r) {
        let o = this.timelineDefs.get(e);
        if (this.aliases.has(e)) return;
        let s = this.sharedGroups.get(e);
        if (
          (this.destroy(e, {
            reassignSharedPrimary: !1,
            revertGlobalSplits: r?.revertGlobalSplits,
          }),
          !o)
        )
          return;
        if ((s && this.sharedGroups.set(e, s), o.reuse?.sourceTimelineId)) {
          this.aliases.set(e, o.reuse.sourceTimelineId),
            this.recomputeFlipEaseForSource(o.reuse.sourceTimelineId);
          return;
        }
        let i = this.isDynamicTimeline(o, t);
        this.dynamicFlags.set(e, i), this.reanchoredTimelines.delete(e);
        let a = new Set(),
          c = new Set(),
          l = new Map();
        for (let u of t.triggers) {
          let [, d, f] = u;
          if (f)
            for (let g of this.resolveFn(f, { trigger: u }, t))
              c.add(g), l.has(g) || l.set(g, u);
          let p = d?.controlType;
          p && (0, Ce.isValidControlType)(p) && a.add(p),
            p === vt.TimelineControlType.LOAD && !l.has(null) && l.set(null, u);
        }
        if ((this.causeTriggers.set(e, l), !c.size || !i)) {
          let u = this.buildSubTimeline(e, null, a, t);
          u && this.ensureSubs(e).set(null, u);
        }
        if (c.size) {
          let u = this.ensureSubs(e);
          for (let d of c)
            if (!u.has(d)) {
              let f = i
                ? this.buildSubTimeline(e, d, a, t)
                : this.getSub(e, null);
              i && f && u.set(d, f);
            }
        }
        this.flipEaseBySource.set(e, this.shouldFlipEaseForTimeline(e));
      }
      getTimeline(e, t) {
        return this.prepareIfShared(e, t), this.getSub(e, t)?.timeline;
      }
      prepareIfShared(e, t, r = !1) {
        let o = this.sharedGroups.get(e);
        if (!o) {
          let d = this.resolveSourceTimelineId(e);
          d !== e && this.sharedGroups.has(d) && this.prepareIfShared(d, t, r);
          return;
        }
        let s = this.timelineDefs.get(e);
        if (!s) return;
        let i = this.getSub(o.primary, t);
        if (!i) return;
        if (i.timelineId === e) {
          r && this.rewindExhausted(i);
          return;
        }
        let a = i.timelineId;
        oe(i.cleanupFns);
        for (let d of [...(i.swapCleanupFns ?? [])].reverse()) d();
        i.swapCleanupFns?.clear(), oe(this.cleanupFns.get(a));
        let c = i.timeline;
        c.clear(), c.progress(0);
        let l = (0, Ke.convertToGsapDefaults)(s.settings || {}, e);
        c.repeat(typeof l.repeat == "number" ? l.repeat : 0),
          c.repeatDelay(typeof l.repeatDelay == "number" ? l.repeatDelay : 0),
          c.yoyo(l.yoyo === !0);
        let u = typeof l.delay == "number" ? l.delay : 0;
        if (
          (c.delay(u),
          c.reversed(!!s.playInReverse),
          c.timeScale(
            typeof s.settings?.speed == "number" ? s.settings.speed : 1
          ),
          u > 0 && this.rewindSharedRefire && c.totalTime(-u),
          (i.timelineDef = { ...s, actions: s.actions || [] }),
          (i.timelineId = e),
          this.timelineTargetsCache.delete(i),
          this.env.win.SplitText && s.actions?.length)
        ) {
          let d = i.rebuildState;
          (i.rebuildState = "building"),
            this.splitText.splitForActions(
              s.actions,
              t,
              e,
              i,
              this.env.win.SplitText,
              i.owningInteraction
            );
          let f = i.rebuildState;
          i.rebuildState = f === "rebuild_pending" || f === "idle" ? "idle" : d;
        }
        (i.hasVolatileValues = !1), this.buildTimeline(i);
      }
      rewindExhausted(e) {
        if (!(e.timeline.totalProgress() >= 1)) return;
        e.hasVolatileValues && e.timeline.invalidate(),
          e.timeline.totalProgress(0);
        let r = e.timeline.delay();
        r > 0 && e.timeline.totalTime(-r);
      }
      getAllTimelines(e) {
        let t = this.resolveAlias(e),
          r = this.subs.get(t);
        if (!r) return [];
        for (let o of r.keys()) this.prepareIfShared(e, o);
        return Array.from(r.values()).map((o) => o.timeline);
      }
      invalidateVolatileFromStart(e, t) {
        let r = t != null ? t === 0 : e.timeline.progress() === 0;
        e.hasVolatileValues && r && e.timeline.invalidate();
      }
      setTimelineGroups(e) {
        this.timelineGroupsEnabled = e;
      }
      setRewindSharedRefire(e) {
        this.rewindSharedRefire = e;
      }
      play(e, t, r) {
        this.prepareIfShared(e, t, r == null && this.rewindSharedRefire);
        let o = this.getSub(e, t);
        o &&
          (this.refreshLineSplits(o),
          this.invalidateVolatileFromStart(o, r),
          o.timeline.play(r ?? void 0));
      }
      pause(e, t, r) {
        this.prepareIfShared(e, t);
        let o = this.getSubOrNull(e, t);
        o && (r !== void 0 ? o.timeline.pause(r) : o.timeline.pause());
      }
      resume(e, t, r) {
        this.prepareIfShared(e, t);
        let o = this.getSubOrNull(e, t);
        o &&
          (this.refreshLineSplits(o),
          this.invalidateVolatileFromStart(o, r),
          o.timeline.resume(r));
      }
      reverse(e, t, r) {
        this.prepareIfShared(e, t);
        let o = this.getSub(e, t);
        o && (this.refreshLineSplits(o), o.timeline.reverse(r));
      }
      restart(e, t) {
        this.prepareIfShared(e, t);
        let r = this.getSub(e, t);
        r &&
          (this.refreshLineSplits(r),
          r.hasVolatileValues && r.timeline.invalidate(),
          r.timeline.restart());
      }
      getTriggerMetadata(e) {
        return this.timelineDefs.get(e)?.triggerMetadata ?? null;
      }
      hasActions(e) {
        return (this.getTimelineDef(e)?.actions?.length ?? 0) > 0;
      }
      fireInterval(e, t, r = {}) {
        this.pluginRuntimeBridge.fireInterval({
          coordinator: this,
          timelineId: e,
          element: t,
          options: r,
          animation: this.animation,
        });
      }
      registerIntervalHandler(e, t) {
        this.pluginRuntimeBridge.registerIntervalHandler(e, t);
      }
      getOneShotTimelineContext(e) {
        let t = this.getTimelineDef(e);
        return t
          ? {
              timelineId: e,
              timelineDef: t,
              getFirstActionTargets: (r) => this.getFirstActionTargets(e, r),
              getActionTweenConfig: (r, o, s) =>
                this.getActionTweenConfig(r, o, s),
              buildActionTimeline: (r) => this.buildOneShotActionTimeline(e, r),
              registerCleanup: (r) => this.registerCleanup(e, r),
            }
          : null;
      }
      getTimelineDef(e) {
        return this.timelineDefs.get(this.resolveAlias(e));
      }
      getFirstActionTargets(e, t) {
        let o = this.getTimelineDef(e)?.actions?.[0];
        return o ? this.collectTargets(o, t, e) : [];
      }
      getActionTweenConfig(e, t, r) {
        let o = this.getHandler(t);
        if (!o?.createTweenConfig) return null;
        let s = e.properties[t] || {};
        return o.createTweenConfig(s, r);
      }
      registerCleanup(e, t, r) {
        let o = r === void 0 ? void 0 : this.getSubOrNull(e, r);
        if (o) {
          let i = o.swapCleanupFns ?? new Set();
          return (
            (o.swapCleanupFns = i),
            i.add(t),
            () => {
              i.delete(t);
            }
          );
        }
        let s = this.cleanupFns.get(e) ?? new Set();
        return (
          this.cleanupFns.set(e, s),
          s.add(t),
          () => {
            s.delete(t);
          }
        );
      }
      publishChannel(e, t, r) {
        this.pluginRuntimeBridge.publish(e, t, r);
      }
      subscribeChannel(e, t, r, o) {
        return this.pluginRuntimeBridge.subscribe(e, t, r, o);
      }
      buildOneShotActionTimeline(e, t) {
        let r = this.getTimelineDef(e);
        if (!r?.actions?.length) return null;
        let o = this.animation.timeline();
        if (!o) return null;
        t.beforeTweens?.(o);
        for (let s of r.actions)
          this.buildTweensForAction(
            s,
            t.targets,
            o,
            e,
            !1,
            t.varsTransform,
            void 0,
            void 0,
            void 0,
            t.cleanupBucket
          );
        return o;
      }
      togglePlayReverse(e, t) {
        this.prepareIfShared(e, t);
        let r = this.getSub(e, t);
        if (!r) return;
        this.refreshLineSplits(r);
        let o = r.timeline,
          s = o.progress();
        this.invalidateVolatileFromStart(r),
          s === 0
            ? o.play()
            : s === 1
            ? o.reverse()
            : o.reversed()
            ? o.play()
            : o.reverse();
      }
      seek(e, t, r) {
        this.getSubOrNull(e, r)?.timeline.seek(t);
      }
      setTimeScale(e, t, r) {
        this.prepareIfShared(e, r),
          (this.timelineGroupsEnabled
            ? this.getSub(e, r)
            : this.getSubOrNull(e, r)
          )?.timeline.timeScale(t);
      }
      setTotalProgress(e, t, r) {
        let o = this.getSubOrNull(e, r);
        o && (this.refreshLineSplits(o), o.timeline.totalProgress(t));
      }
      setContinuousProgress(e, t, r) {
        this.getSub(e, r)?.timeline.progress(Math.max(0, Math.min(1, t)));
      }
      isPlaying(e, t) {
        return !!this.getSubOrNull(e, t)?.timeline.isActive();
      }
      isPaused(e, t) {
        return !!this.getSubOrNull(e, t)?.timeline.paused();
      }
      destroy(e, t) {
        this.aliases.delete(e);
        let r = this.sharedGroups.get(e);
        if ((t?.reassignSharedPrimary ?? !0) && r && r.primary === e) {
          let a;
          for (let [c, l] of this.sharedGroups)
            if (l === r && c !== e) {
              a = c;
              break;
            }
          if (a) {
            (r.primary = a), this.aliases.delete(a);
            for (let [u, d] of this.sharedGroups)
              d === r && u !== e && u !== a && this.aliases.set(u, a);
            let c = this.timelineDefs.get(a),
              l = this.getInteractionForTimeline(a);
            this.dynamicFlags.set(
              a,
              !!(c && l && this.isDynamicTimeline(c, l))
            );
          }
        }
        let o = r && r.primary !== e ? r.primary : void 0;
        if (o) {
          let a = this.subs.get(o);
          if (a) {
            for (let c of a.values())
              if (c.timelineId === e) {
                for (let l of c.cleanupFns ?? []) l();
                c.cleanupFns?.clear();
                for (let l of [...(c.swapCleanupFns ?? [])].reverse()) l();
                c.swapCleanupFns?.clear(),
                  c.timeline.revert({ kill: !1 }),
                  c.timeline.clear(),
                  (c.rebuildState = c.timeline.data?.splitLines
                    ? "idle"
                    : "init"),
                  this.timelineTargetsCache.delete(c);
              }
          }
        }
        this.pluginRuntimeBridge.destroyTimeline(e);
        let s = this.subs.get(e),
          i = new Set();
        if (s) {
          for (let [, a] of s)
            a.timelineId !== e && i.add(a.timelineId), this.disposeSub(a);
          (t?.revertGlobalSplits ?? !0) && this.splitText.revertAll();
        }
        oe(this.cleanupFns.get(e));
        for (let a of i) oe(this.cleanupFns.get(a)), this.cleanupFns.delete(a);
        if (
          (this.cleanupFns.delete(e),
          this.subs.delete(e),
          this.dynamicFlags.delete(e),
          this.reanchoredTimelines.delete(e),
          this.causeTriggers.delete(e),
          this.flipEaseBySource.delete(e),
          this.sharedGroups.delete(e),
          (t?.reassignSharedPrimary ?? !0) && r)
        ) {
          let a,
            c = 0;
          for (let [l, u] of this.sharedGroups)
            if (u === r && ((a = l), ++c > 1)) break;
          if (c === 1 && a !== void 0) {
            let l = this.subs.get(a);
            if (l)
              for (let [u, d] of l)
                d.timelineId !== a && this.prepareIfShared(a, u);
            this.sharedGroups.delete(a);
          }
        }
      }
      isDynamicTimeline(e, t) {
        let r = t.triggers.some(
          ([, s]) => s?.controlType !== vt.TimelineControlType.LOAD
        );
        if (t.scope?.type === "component" && r) return !0;
        let o = e.actions;
        if (!o?.length) return !1;
        for (let s of o) {
          for (let i of s.targets ?? []) {
            if (this.getTargetResolver(i)?.isDynamic) return !0;
            if (i.length === 3 && i[2]) {
              let c = i[2];
              if (
                c.filterBy &&
                c.relationship !== "none" &&
                this.getTargetResolver(c.filterBy)?.isDynamic
              )
                return !0;
            }
          }
          if (r) {
            for (let i in s.properties)
              if (this.getHandler(i)?.requiresTriggerElementContext) return !0;
          }
        }
        return !1;
      }
      ensureSubs(e) {
        return (
          this.subs.has(e) || this.subs.set(e, new Map()), this.subs.get(e)
        );
      }
      getSub(e, t) {
        let r = this.resolveAlias(e),
          o = this.ensureSubs(r),
          s = this.dynamicFlags.get(r),
          i = o.get(s ? t : null);
        return (
          i || ((i = this.buildSubTimeline(r, t)), i && o.set(s ? t : null, i)),
          i
        );
      }
      getSubOrNull(e, t) {
        let r = this.resolveAlias(e),
          o = this.dynamicFlags.get(r);
        return this.subs.get(r)?.get(o ? t ?? null : null);
      }
      buildSubTimeline(e, t, r, o) {
        let s = this.timelineDefs.get(e),
          i = s?.actions,
          a = s?.settings,
          c = this.env.win.gsap;
        if (!c) return;
        let l = c.timeline({
            ...(0, Ke.convertToGsapDefaults)(a || {}, e),
            paused: !0,
            reversed: !!s?.playInReverse,
            data: { id: e, triggerEl: t || void 0 },
          }),
          u = s
            ? { ...s, actions: i || [] }
            : { id: e, pageId: "", deleted: !1, actions: [] },
          d = {
            timeline: l,
            timelineId: e,
            elementContext: t,
            timelineDef: u,
            rebuildState: "init",
            controlTypes: r,
            owningInteraction: o,
          };
        return (
          i?.length &&
            (this.env.win.SplitText &&
              this.splitText.splitForActions(
                i,
                t,
                e,
                d,
                this.env.win.SplitText,
                o
              ),
            this.buildTimeline(d),
            this.padTimelineToCanvas(d)),
          d
        );
      }
      padTimelineToCanvas(e) {
        let { canvasDuration: t } = e.timelineDef;
        if (t == null) return;
        let r = e.timeline;
        r.duration() < t && r.to({}, { duration: 0 }, t);
      }
      buildTimeline(e) {
        let t = e.timelineDef,
          r = e.elementContext,
          o = e.timeline,
          s = e.timelineId,
          i = new Map();
        for (let a = 0; a < t.actions.length; a++) {
          let c = t.actions[a];
          if (!c) continue;
          let l = JSON.stringify(c.targets),
            u = !0,
            d = (0, ai.getSplitTextType)(c),
            f = d === "none" ? l : `${l}_split_${d}`,
            p = (c.tt ?? 0) !== 0;
          for (let m of Object.values(c.properties ?? {})) {
            let E = i.get(f) || new Set();
            i.set(f, E);
            for (let v of Object.keys(m || {}))
              E.has(v) ? p && (u = !1) : E.add(v);
          }
          let g = this.collectTargetGroups(c, r, s, e.owningInteraction),
            h = g.flatMap((m) => m.elements);
          if (!h.length) {
            let m = !1;
            for (let E in c.properties)
              if (this.getHandler(E)?.createCustomTween) {
                m = !0;
                break;
              }
            if (!m) continue;
          }
          let y = this.collectDelegatedTargets(g, h),
            w = y ? y.plain : h,
            b = y ? h : void 0;
          (d !== "none" &&
            w.length > 0 &&
            this.env.win.SplitText &&
            ((w = this.splitText.getSplitElements(w, d)),
            (b = void 0),
            w.length === 0 && !y?.groups.length)) ||
            this.buildTweensForAction(
              c,
              w,
              o,
              s,
              u,
              void 0,
              r,
              t.triggerMetadata?.role,
              e,
              void 0,
              y?.groups,
              b
            );
        }
      }
      collectTargets(e, t, r, o) {
        return this.collectTargetGroups(e, t, r, o).flatMap((s) => s.elements);
      }
      collectTargetGroups(e, t, r, o) {
        let s = [];
        if (!e.targets) return s;
        let i = o ?? this.getInteractionForTimeline(r),
          a = t != null && this.reanchoredTimelines.has(this.resolveAlias(r)),
          c = (
            this.causeTriggers.get(r) ??
            this.causeTriggers.get(this.sharedGroups.get(r)?.primary ?? r)
          )?.get(t);
        for (let l of e.targets ?? []) {
          let u = this.resolveFn(
            l,
            t
              ? { triggerElement: t, anchorFilterToTrigger: a, causeTrigger: c }
              : { causeTrigger: c },
            i
          );
          s.push({ td: l, elements: u });
        }
        return s;
      }
      collectDelegatedTargets(e, t) {
        let r = null,
          o = new Set();
        for (let { td: i, elements: a } of e) {
          let c = this.getTargetResolver(i);
          if (c?.buildTween) {
            r ??= new Map();
            let l = r.get(c);
            l || r.set(c, (l = { resolver: c, targets: [] })),
              l.targets.push(...a);
          } else for (let l of a) o.add(l);
        }
        if (!r) return null;
        let s = new Set();
        for (let i of r.values()) for (let a of i.targets) s.add(a);
        return {
          groups: [...r.values()].filter((i) => i.targets.length > 0),
          plain: t.filter((i) => o.has(i) || !s.has(i)),
        };
      }
      buildTweensForAction(e, t, r, o, s, i, a, c, l, u, d, f) {
        let p = this.shouldFlipEaseForTimeline(o),
          g = l?.timelineDef.canvasDuration != null;
        for (let h in e.properties) {
          let y = h,
            w = this.getHandler(y);
          if (!w) continue;
          let b = e.properties[y] || {};
          try {
            let m = e.timing?.position;
            if (
              ((m =
                typeof m == "string" && m.endsWith("ms")
                  ? (0, Ce.toSeconds)(m)
                  : m ?? 0),
              d?.length && typeof m == "string")
            ) {
              let A = `ix3-position-${e.id}-${h}`;
              r.addLabel(A, m), (m = A);
            }
            let E = e.timing?.duration ?? vt.DEFAULTS.DURATION,
              v = (0, Ke.getStaggerConfig)(
                e.timing?.stagger,
                (0, Ce.buildEaseContextId)(e.id, "stagger")
              );
            v && E === 0 && (E = 0.001);
            let T = { id: e.id, presetId: e.presetId, color: e.color },
              S = {
                force3D: !0,
                ...(!s && { immediateRender: s }),
                data: T,
                ...(e.tt !== 3 && { duration: (0, Ce.toSeconds)(E) }),
                ...(e.timing?.repeat != null && {
                  repeat: g && e.timing.repeat < 0 ? 0 : e.timing.repeat,
                }),
                ...(e.timing?.repeatDelay != null && {
                  repeatDelay: (0, Ce.toSeconds)(e.timing.repeatDelay),
                }),
                ...(e.timing?.yoyo != null && { yoyo: e.timing.yoyo }),
                ...(v && { stagger: v }),
              };
            e.timing?.ease != null &&
              (0, Ke.applyEase)(
                S,
                e.timing.ease,
                (0, Ce.buildEaseContextId)(e.id, "timing")
              ),
              p && (S.easeReverse = !0);
            let _ = d?.length ? f ?? t.concat(...d.map((A) => A.targets)) : t;
            if (w.createTweenConfig) {
              let A = w.createTweenConfig(b, _);
              i?.(y, e, A),
                A.modifiers &&
                  (S.modifiers = { ...S.modifiers, ...A.modifiers }),
                ci(l, A);
              let R = Object.keys(A.from || {}).length > 0,
                M = Object.keys(A.to || {}).length > 0,
                C = e.tt ?? 0;
              if (C === 0 && !M) continue;
              if (C === 1 && !R) continue;
              if (C === 2 && !R && !M) continue;
              if (C === 3 && !M) continue;
              (d?.length && t.length === 0) ||
                (C === 1
                  ? r.from(t, { ...S, ...A.from }, m)
                  : C === 2
                  ? r.fromTo(t, { ...A.from }, { ...S, ...A.to }, m)
                  : C === 3
                  ? r.set(t, { ...S, ...A.to }, m)
                  : r.to(t, { ...S, ...A.to }, m));
              for (let I of d ?? []) {
                let L = I.resolver.buildTween({
                  timeline: r,
                  action: e,
                  tweenType: C,
                  config: A,
                  vars: { ...S },
                  targets: I.targets,
                  position: m ?? 0,
                });
                L && this.routeCleanup(L, o, l, u);
              }
            } else if (w.createCustomTween) {
              let A = w.createCustomTween(r, e, b, S, _, m || 0, {
                triggerElement: a ?? null,
                timelineRole: c,
                subscribeChannel: (R, M) =>
                  this.subscribeChannel(o, R, a ?? null, M),
                flagVolatileValues: (R) => ci(l, R),
                animation: this.animation,
              });
              A && this.routeCleanup(A, o, l, u);
            }
          } catch (m) {
            console.error("Error building tween:", m);
          }
        }
      }
      routeCleanup(e, t, r, o) {
        if (o != null) o.add(e);
        else if (r != null) {
          let s = r.cleanupFns ?? new Set();
          (r.cleanupFns = s), s.add(e);
        } else this.registerCleanup(t, e);
      }
      scheduleRebuild(e) {
        if (
          e.rebuildState === "building" ||
          e.rebuildState === "rebuild_pending"
        ) {
          e.rebuildState = "rebuild_pending";
          return;
        }
        (e.rebuildState = "building"),
          this.timelineTargetsCache.delete(e),
          this.rebuildTimelineOnTheFly(e);
      }
      rebuildTimelineOnTheFly(e) {
        let t = e.timeline.totalProgress(),
          r = e.controlTypes?.has(vt.TimelineControlType.LOAD) && t !== 1,
          o = e.timeline.isActive() || r,
          s = e.timeline.reversed() === !0;
        e.timeline.pause(),
          e.timeline.revert({ kill: !1 }),
          e.timeline.clear(),
          oe(e.cleanupFns),
          this.buildTimeline(e),
          this.padTimelineToCanvas(e),
          e.timeline.totalProgress(t),
          e.scrollTriggerIds && e.scrollTriggerConfigs
            ? this.scroll.rebindScrollTriggers(e)
            : o && (s ? e.timeline.reverse() : e.timeline.play()),
          e.rebuildState === "rebuild_pending"
            ? ((e.rebuildState = "building"), this.rebuildTimelineOnTheFly(e))
            : (e.rebuildState = "idle");
      }
      disposeSub(e) {
        (e.rebuildState = "init"),
          e.timeline && (e.timeline.revert(), e.timeline.kill()),
          this.scroll.cleanupSubScrollTriggers(e),
          oe(e.cleanupFns),
          oe(e.swapCleanupFns),
          this.timelineTargetsCache.delete(e);
      }
      promoteToPerElement(e) {
        this.reanchoredTimelines.add(e),
          this.dynamicFlags.set(e, !0),
          this.discardBuiltSubs(e);
      }
      discardBuiltSubs(e) {
        let t = this.subs.get(e);
        if (t) {
          for (let [, r] of t) this.disposeSub(r);
          t.clear();
        }
        oe(this.cleanupFns.get(e)), this.cleanupFns.delete(e);
      }
      rebuildScrollDirectionGroup(e, t) {
        let r = this.getSubOrNull(e, t);
        r &&
          (r.timeline.pause(),
          r.timeline.clear(),
          oe(r.cleanupFns),
          this.timelineTargetsCache.delete(r),
          this.buildTimeline(r));
      }
      setupScrollControl(e, t, r, o, s) {
        this.scroll.setupScrollControl(e, t, r, o, s);
      }
      setupScrollDirectionPair(e, t, r, o, s) {
        this.scroll.setupScrollDirectionPair(e, t, r, o, s);
      }
      setupScrollControls(e, t, r, o) {
        this.scroll.setupScrollControls(e, t, r, o);
      }
      getScrollTriggers() {
        return this.scroll.getScrollTriggers();
      }
      releaseScrollTrigger(e) {
        this.scroll.releaseScrollTrigger(e);
      }
      destroyMarkerFocus() {
        this.scroll.destroyMarkerFocus();
      }
      refreshLineSplits(e) {
        e.timeline.data?.splitLines &&
          this.splitText.refreshLineSplits(this.getTimelineTargets(e));
      }
      getTimelineTargets(e) {
        let t = this.timelineTargetsCache.get(e);
        if (t) return t;
        t = new WeakSet();
        for (let r of e.timelineDef.actions ?? [])
          for (let o of this.collectTargets(
            r,
            e.elementContext,
            e.timelineId,
            e.owningInteraction
          ))
            t.add(o);
        return this.timelineTargetsCache.set(e, t), t;
      }
      scheduleRebuildForElement(e) {
        for (let [, t] of this.subs)
          for (let [, r] of t)
            this.getTimelineTargets(r).has(e) && this.scheduleRebuild(r);
      }
    };
  function ci(n, e) {
    n &&
      !n.hasVolatileValues &&
      (0, Ke.configHasVolatileValue)(e) &&
      (n.hasVolatileValues = !0);
  }
  function oe(n) {
    if (n) {
      for (let e of n) e();
      n.clear();
    }
  }
});
var ui = O((Xn) => {
  "use strict";
  Object.defineProperty(Xn, "__esModule", { value: !0 });
  Object.defineProperty(Xn, "ConditionEvaluator", {
    enumerable: !0,
    get: function () {
      return Yn;
    },
  });
  var Pe = K(),
    Yn = class {
      getConditionEvaluator;
      sharedObservers = new Map();
      conditionCache = new Map();
      CACHE_TTL = 100;
      constructor(e) {
        this.getConditionEvaluator = e;
      }
      evaluateConditionsForTrigger = async (e, t) => {
        if (!e?.length) return !0;
        let r = e.some(([o]) => o === Pe.CORE_OPERATORS.OR);
        return this.evaluateCondition(
          [r ? Pe.CORE_OPERATORS.OR : Pe.CORE_OPERATORS.AND, { conditions: e }],
          t
        );
      };
      observeConditionsForTrigger = (e, t) => {
        if (!e?.length) return () => {};
        let r = [],
          o = [];
        for (let i of e)
          this.getConditionEvaluator(i)?.isReactive ?? !1
            ? r.push(i)
            : o.push(i[0]);
        if (r.length === 0) return () => {};
        let s = r.map((i) => this.getOrCreateSharedObserver(i, t));
        return () => {
          for (let i of s) i();
        };
      };
      disposeSharedObservers = () => {
        for (let [e, t] of this.sharedObservers)
          try {
            t.cleanup();
          } catch (r) {
            console.error("Error disposing shared observer: %s", e, r);
          }
        this.sharedObservers.clear(), this.conditionCache.clear();
      };
      observeCondition = (e, t) => {
        let r = this.getEvaluator(e);
        if (r?.observe)
          try {
            return r.observe(e, t);
          } catch (o) {
            console.error("Error setting up condition observer:", o);
          }
      };
      getEvaluator = (e) => {
        let [t] = e;
        return t === Pe.CORE_OPERATORS.AND || t === Pe.CORE_OPERATORS.OR
          ? this.getLogicalEvaluator(t)
          : this.getConditionEvaluator(e);
      };
      getLogicalEvaluator = (e) => ({
        evaluate: async (t, r) => {
          let [, o, s] = t,
            { conditions: i } = o || {};
          if (!Array.isArray(i)) return !1;
          if (!i.length) return !0;
          let a = e === Pe.CORE_OPERATORS.OR,
            c = s === 1;
          for (let l of i) {
            let u = await this.evaluateCondition(l, r);
            if (a ? u : !u) return a ? !c : !!c;
          }
          return a ? !!c : !c;
        },
        observe: (t, r) => {
          let [, o] = t,
            { conditions: s } = o || {};
          if (!Array.isArray(s)) return () => {};
          let i = s.map((a) =>
            this.observeCondition(a, async () =>
              r(await this.evaluateCondition(t))
            )
          );
          return () => i.forEach((a) => a && a());
        },
      });
      evaluateCondition = async (e, t) => {
        let r = this.generateConditionCacheKey(e, t),
          o = Date.now(),
          s = this.conditionCache.get(r);
        if (s && o - s.timestamp < this.CACHE_TTL) return s.result;
        let i = this.getEvaluator(e);
        if (!i)
          return (
            console.warn(`No evaluator found for condition type '${e[0]}'`), !1
          );
        try {
          let a = await i.evaluate(e, t);
          return this.conditionCache.set(r, { result: a, timestamp: o }), a;
        } catch (a) {
          return console.error("Error evaluating condition:", a), !1;
        }
      };
      generateConditionCacheKey = (e, t) => {
        let [r, o, s] = e,
          i = o ? JSON.stringify(o) : "",
          a = s ? ":negate" : "",
          c = t ? `:ctx:${t.id}` : "";
        return `${r}:${i}${a}${c}`;
      };
      invalidateConditionCache = (e) => {
        let [t] = e,
          r = [];
        for (let o of this.conditionCache.keys())
          o.startsWith(`${t}:`) && r.push(o);
        r.forEach((o) => this.conditionCache.delete(o));
      };
      generateObserverKey = (e) => {
        let [t, r, o] = e,
          s = r ? JSON.stringify(r) : "";
        return `${t}:${s}${o ? ":negate" : ""}`;
      };
      getOrCreateSharedObserver = (e, t) => {
        let r = this.generateObserverKey(e),
          o = this.sharedObservers.get(r);
        if (!o) {
          let s = this.getEvaluator(e);
          if (!s?.observe) return () => {};
          let i = new Set(),
            a = s.observe(e, async () => {
              this.invalidateConditionCache(e);
              let c = Array.from(i, async (l) => {
                try {
                  await l();
                } catch (u) {
                  console.error("Error in shared observer callback:", u);
                }
              });
              await Promise.allSettled(c);
            });
          if (!a) return () => {};
          (o = { cleanup: a, refCount: 0, callbacks: i }),
            this.sharedObservers.set(r, o);
        }
        return (
          o.callbacks.add(t),
          o.refCount++,
          () => this.releaseSharedObserver(r, t)
        );
      };
      releaseSharedObserver = (e, t) => {
        let r = this.sharedObservers.get(e);
        if (
          !(!r || !r.callbacks.delete(t)) &&
          ((r.refCount = Math.max(0, r.refCount - 1)),
          r.refCount <= 0 && r.callbacks.size === 0)
        ) {
          try {
            r.cleanup();
          } catch (s) {
            console.error("Error cleaning up shared observer:", s);
          }
          this.sharedObservers.delete(e);
        }
      };
    };
});
var fi = O((Zn) => {
  "use strict";
  Object.defineProperty(Zn, "__esModule", { value: !0 });
  Object.defineProperty(Zn, "ConditionalPlaybackManager", {
    enumerable: !0,
    get: function () {
      return Qn;
    },
  });
  var mf = K(),
    Qn = class {
      matchMediaInstances = new Map();
      setupConditionalContext = (e, t, r) => {
        let { conditionalPlayback: o, triggers: s, id: i } = e;
        if (!o || o.length === 0) {
          t(null);
          return;
        }
        this.cleanup(i);
        let a = window.gsap?.matchMedia();
        if (!a) {
          t(null);
          return;
        }
        this.matchMediaInstances.set(i, a);
        let c = !0,
          l = s.some(
            ([, { controlType: u }]) => u === mf.TimelineControlType.LOAD
          );
        a.add(this.buildConditionsObject(o), (u) => {
          if (l && !c) return !1;
          c = !1;
          let d = this.evaluateConditions(u.conditions || {}, o);
          return (!d || d.behavior === "skip-to-end") && t(d), r;
        });
      };
      cleanup = (e) => {
        let t = this.matchMediaInstances.get(e);
        t && (t.revert(), this.matchMediaInstances.delete(e));
      };
      destroy = () => {
        for (let [e] of this.matchMediaInstances) this.cleanup(e);
        this.matchMediaInstances.clear();
      };
      buildConditionsObject = (e) => {
        let t = {};
        for (let r of e)
          switch (r.type) {
            case "prefers-reduced-motion": {
              t.prefersReduced = "(prefers-reduced-motion: reduce)";
              break;
            }
            case "breakpoint": {
              (r.breakpoints || []).forEach((s) => {
                let i = yf[s];
                i && (t[`breakpoint_${s}`] = i);
              });
              break;
            }
            default:
              break;
          }
        return (t.fallback = "(min-width: 0px)"), t;
      };
      evaluateConditions(e, t) {
        let r = [];
        for (let i of t)
          i.type === "prefers-reduced-motion" &&
            e.prefersReduced &&
            r.push({ condition: i, type: "prefers-reduced-motion" }),
            i.type === "breakpoint" &&
              (i.breakpoints || []).some((l) => e[`breakpoint_${l}`]) &&
              r.push({ condition: i, type: "breakpoint" });
        if (r.length === 0) return null;
        let o = r.find(({ condition: i }) => i.behavior === "dont-animate");
        if (o)
          return {
            behavior: "dont-animate",
            matchedConditions: {
              prefersReduced: o.type === "prefers-reduced-motion",
              breakpointMatched: o.type === "breakpoint",
            },
          };
        let s = r[0];
        return {
          behavior: s.condition.behavior,
          matchedConditions: {
            prefersReduced: s.type === "prefers-reduced-motion",
            breakpointMatched: s.type === "breakpoint",
          },
        };
      }
    },
    yf = {
      tiny: "(max-width: 479px) and (min-width: 0px)",
      small: "(max-width: 767px) and (min-width: 480px)",
      medium: "(max-width: 991px) and (min-width: 768px)",
      main: "(min-width: 992px)",
    };
});
var pi = O((er) => {
  "use strict";
  Object.defineProperty(er, "__esModule", { value: !0 });
  Object.defineProperty(er, "PluginRegistry", {
    enumerable: !0,
    get: function () {
      return Jn;
    },
  });
  var Tf = mt(),
    Jn = class {
      plugins = new Map();
      extensionsByPoint = new Map();
      activePlugins = new Set();
      pluginStorage = new Map();
      constructor() {
        [
          "trigger",
          "action",
          "targetResolver",
          "condition",
          "roleActivationObserver",
          "roleAppliedQuery",
          "triggerContract",
        ].forEach((e) => this.extensionsByPoint.set(e, new Map()));
      }
      async registerPlugin(e) {
        let t = di(e.manifest.id);
        if (this.plugins.has(t))
          throw new Error(`Plugin ${t} is already registered`);
        let r = Object.entries(e.manifest.dependencies ?? {});
        for (let [o] of r)
          if (!this.plugins.has(o))
            throw new Error(`Missing dependency: ${o} required by ${t}`);
        this.plugins.set(t, e), e.initialize && (await e.initialize());
        for (let o of e.extensions) this.registerExtension(o);
        r.length || (await this.activatePlugin(t));
      }
      registerExtension(e) {
        this.extensionsByPoint.has(e.extensionPoint) ||
          this.extensionsByPoint.set(e.extensionPoint, new Map());
        let t = this.extensionsByPoint.get(e.extensionPoint),
          r = e.id;
        if (t.has(r))
          throw new Error(
            `Extension ${r} is already registered for point ${e.extensionPoint}`
          );
        t.set(r, e),
          e.extensionPoint === "triggerContract" &&
            (0, Tf.registerTriggerContract)(r, e.implementation);
      }
      async activatePlugin(e) {
        if (this.activePlugins.has(e)) return;
        let t = this.plugins.get(e);
        if (!t) throw new Error(`Cannot activate unknown plugin: ${e}`);
        let r = Object.keys(t.manifest.dependencies ?? {});
        for (let o of r) await this.activatePlugin(o);
        t.activate && (await t.activate()), this.activePlugins.add(e);
      }
      async deactivatePlugin(e) {
        if (!this.activePlugins.has(e)) return;
        let t = this.plugins.get(e);
        if (!t) throw new Error(`Cannot deactivate unknown plugin: ${e}`);
        t.deactivate && (await t.deactivate()), this.activePlugins.delete(e);
      }
      async unregisterPlugin(e, t) {
        let r = di([e, t]),
          o = this.plugins.get(r);
        if (o) {
          this.activePlugins.has(r) && (await this.deactivatePlugin(r));
          for (let s of o.extensions)
            s.extensionPoint === "condition" &&
              s.implementation.dispose &&
              (await s.implementation.dispose()),
              this.extensionsByPoint
                .get(s.extensionPoint)
                ?.delete(`${r}:${s.id}`);
          o.dispose && (await o.dispose()),
            this.plugins.delete(r),
            this.pluginStorage.delete(r);
        }
      }
      getExtensions(e) {
        return this.extensionsByPoint.get(e) || new Map();
      }
      getExtensionImpl(e, t) {
        return this.getExtensions(t).get(e)?.implementation;
      }
      getTriggerHandler([e]) {
        return this.getExtensionImpl(e, "trigger");
      }
      getRoleActivationObserver(e) {
        return this.getExtensionImpl(e, "roleActivationObserver");
      }
      getRoleAppliedQuery(e) {
        return this.getExtensionImpl(e, "roleAppliedQuery");
      }
      getActionHandler(e) {
        return this.getExtensionImpl(e, "action");
      }
      getTargetResolver([e]) {
        return this.getExtensionImpl(e, "targetResolver");
      }
      getConditionEvaluator([e]) {
        return this.getExtensionImpl(e, "condition");
      }
      getAllPlugins() {
        return this.plugins.values();
      }
    };
  function di(n) {
    return `${n[0]}:${n[1]}`;
  }
});
var Ye = O((nr) => {
  "use strict";
  Object.defineProperty(nr, "__esModule", { value: !0 });
  Object.defineProperty(nr, "BaseTriggerStrategy", {
    enumerable: !0,
    get: function () {
      return tr;
    },
  });
  var tr = class {
    runTrigger;
    runTimelineAction;
    skipToEndState;
    constructor(e, t, r) {
      (this.runTrigger = e),
        (this.runTimelineAction = t),
        (this.skipToEndState = r);
    }
  };
});
var gi = O((ir) => {
  "use strict";
  Object.defineProperty(ir, "__esModule", { value: !0 });
  Object.defineProperty(ir, "StandardTriggerStrategy", {
    enumerable: !0,
    get: function () {
      return sr;
    },
  });
  var rr = K(),
    vf = Ye();
  function hi(n) {
    if (!n || typeof n != "object") return !1;
    let e = n;
    return e.type === "timeline-role" && typeof e.role == "string";
  }
  function bf(n) {
    if (!n || typeof n != "object") return !1;
    let e = n;
    return e.type === "playback-control" && typeof e.control == "string";
  }
  function or(n) {
    if (!n || typeof n != "object") return !1;
    let e = n;
    return e.target instanceof HTMLElement && typeof e.type != "string";
  }
  var sr = class extends vf.BaseTriggerStrategy {
    getTimelineIdsForRole;
    resolveAssignedTimelineIds;
    notifyRoleActivationObservers;
    isInInteractionScope;
    isRoleApplied;
    constructor(e, t, r, o, s, i, a, c) {
      super(e, t, r),
        (this.getTimelineIdsForRole = o),
        (this.resolveAssignedTimelineIds = s),
        (this.notifyRoleActivationObservers = i),
        (this.isInInteractionScope = a),
        (this.isRoleApplied = c);
    }
    bind(e, t, r) {
      let {
          interactionId: o,
          elements: s,
          triggerHandler: i,
          eventManager: a,
          conditionalContext: c,
          cleanupMap: l,
          delay: u,
        } = r,
        d = e[1];
      for (let f of s) {
        if (!f) continue;
        let p = l.get(f);
        p || ((p = new Set()), l.set(f, p));
        let g = new Map(),
          h = (b) => {
            let m = b.settles;
            return (
              (b.settles = []),
              m.length
                ? () => {
                    for (let E of m)
                      try {
                        E();
                      } catch (v) {
                        console.error(
                          "Error in activation completion callback:",
                          v
                        );
                      }
                  }
                : void 0
            );
          },
          y = (b) => {
            if (b)
              try {
                b();
              } catch (m) {
                console.error("Error in activation completion callback:", m);
              }
          },
          w = i(e, f, a, (b) => {
            let m = or(b) ? b.target : f;
            if (m !== f && !this.isInInteractionScope(t, m)) return;
            let E = bf(b) ? b.control : void 0,
              v = hi(b) ? b.onComplete : void 0,
              T,
              S;
            if (hi(b))
              (T = b.role), (S = this.getTimelineIdsForRole(t, b.role));
            else {
              let { assignedGroupId: R, assignedTimelineRole: M } = e[1];
              (T = R === null || R ? void 0 : M),
                (S = this.resolveAssignedTimelineIds(e, t));
            }
            let _ = () =>
              or(b) &&
              b.skipIfActive === !0 &&
              T !== void 0 &&
              this.isRoleApplied(t, T, e, m);
            if (or(b)) {
              let R =
                  b.firstWins === !0 &&
                  t.triggers.some(
                    (C) => C !== e && (0, rr.hasPageLevelTriggerWon)(C)
                  ),
                M =
                  (S?.length === 0 && T === void 0) ||
                  c?.behavior === "dont-animate";
              if ((!R && !M && (0, rr.claimPageLevelTriggerWin)(e), R || _())) {
                y(v);
                return;
              }
            }
            if (S?.length === 0) {
              this.runTrigger(e, m, o, S, void 0, {
                onComplete: v,
                role: T,
              }).catch((R) => {
                console.error("Error in trigger execution:", R), y(v);
              });
              return;
            }
            if (c !== null) {
              if (c.behavior === "skip-to-end") {
                let R = [],
                  M = !1,
                  C = () => {
                    M ||
                      !T ||
                      ((M = !0),
                      this.notifyRoleActivationObservers(t, T, R, e, m));
                  };
                this.skipToEndState(t, m, d, S, E, C);
                for (let I of R)
                  try {
                    I();
                  } catch (L) {
                    console.error(
                      "Error in role activation settle callback:",
                      L
                    );
                  }
              }
              y(v);
              return;
            }
            let A = (R) => {
              this.runTrigger(e, m, o, S, E, { onComplete: R, role: T }).catch(
                (M) => {
                  console.error("Error in trigger execution:", M), R?.();
                }
              );
            };
            if (d.conditionalLogic || !u) A(v);
            else {
              let R = g.get(m);
              if (R && E === R.control && T === R.role) v && R.settles.push(v);
              else {
                R && (clearTimeout(R.timer), h(R)?.(), g.delete(m));
                let M = {
                  control: E,
                  role: T,
                  settles: v ? [v] : [],
                  timer: setTimeout(() => {
                    if ((g.delete(m), _())) {
                      h(M)?.();
                      return;
                    }
                    A(h(M));
                  }, u * 1e3),
                };
                g.set(m, M);
              }
            }
          });
        w && p.add(w),
          p.add(() => {
            for (let b of g.values()) clearTimeout(b.timer), h(b)?.();
            g.size > 0 && (0, rr.releasePageLevelTriggerFired)(e), g.clear();
          });
      }
    }
  };
});
var mi = O((cr) => {
  "use strict";
  Object.defineProperty(cr, "__esModule", { value: !0 });
  Object.defineProperty(cr, "LoadTriggerStrategy", {
    enumerable: !0,
    get: function () {
      return ar;
    },
  });
  var Ef = Ye(),
    ar = class extends Ef.BaseTriggerStrategy {
      loadInteractions;
      getTimeline;
      constructor(e, t, r, o, s) {
        super(e, t, r), (this.loadInteractions = o), (this.getTimeline = s);
      }
      bind(e, t, r) {
        if (window.__wf_ix3) return;
        let { conditionalContext: o, delay: s } = r,
          i = e[1];
        this.loadInteractions.push(() => {
          if (o !== null) {
            o.behavior === "skip-to-end" && this.skipToEndState(t, null);
            return;
          }
          let a = () => {
            for (let c of t.timelineIds ?? []) {
              let l = this.getTimeline(c, null);
              l &&
                (l.data.splitLines
                  ? document.fonts.ready.then(() => {
                      this.runTimelineAction(c, i, null);
                    })
                  : this.runTimelineAction(c, i, null));
            }
          };
          s ? setTimeout(a, s * 1e3) : a();
        });
      }
    };
});
var yi = O((ur) => {
  "use strict";
  Object.defineProperty(ur, "__esModule", { value: !0 });
  Object.defineProperty(ur, "ScrollTriggerStrategy", {
    enumerable: !0,
    get: function () {
      return lr;
    },
  });
  var Sf = Ye(),
    lr = class extends Sf.BaseTriggerStrategy {
      setupScrollControls;
      setupScrollDirectionPair;
      constructor(e, t, r, o, s) {
        super(e, t, r),
          (this.setupScrollControls = o),
          (this.setupScrollDirectionPair = s);
      }
      bind(e, t, r) {
        let { interactionId: o, elements: s, conditionalContext: i } = r,
          a = e[1].scrollTriggerConfig;
        if (!a) return;
        if (i !== null) {
          if (i.behavior === "skip-to-end")
            for (let f of s) f && this.skipToEndState(t, f);
          return;
        }
        let c = s.filter((f) => !!f);
        if (!c.length) return;
        if (a.split !== !0) {
          for (let f of c)
            for (let p of t.timelineIds ?? [])
              this.setupScrollControls(p, o, a, [f]);
          return;
        }
        let l = t.timelineIds ?? [],
          [u, d] = l;
        if (a.scrollDirection != null && u && d && l.length === 2) {
          this.setupScrollDirectionPair(u, d, o, a, c);
          return;
        }
        for (let f of l) this.setupScrollControls(f, o, a, c);
      }
    };
});
var Ti = O((pr) => {
  "use strict";
  Object.defineProperty(pr, "__esModule", { value: !0 });
  Object.defineProperty(pr, "ContinuousChannelManager", {
    enumerable: !0,
    get: function () {
      return fr;
    },
  });
  var fr = class {
      coordinator;
      resolveRole;
      channels;
      animation;
      constructor(e, t) {
        (this.coordinator = e),
          (this.resolveRole = t),
          (this.channels = new Map()),
          (this.animation = e.animation);
      }
      isPreviewEnabled() {
        return !(window.__wf_ix3 && window.__wf_ix3_continuous_preview === !1);
      }
      registerChannel(e) {
        let t = this.resolveRole(e.role);
        if (!t)
          return (
            console.warn(
              `IX3 Continuous: Failed to resolve role '${e.role}' to timeline ID. Channel registration skipped.`
            ),
            null
          );
        let r = new dr(
          {
            timelineId: t,
            initialValue: e.initialValue,
            element: e.element,
            smoothing: e.smoothing,
            animation: this.animation,
            isPreviewEnabled: () => this.isPreviewEnabled(),
          },
          this.coordinator
        );
        return this.channels.set(t, r), r;
      }
      fireInterval(e, t) {
        let r = this.resolveRole(e);
        r &&
          this.coordinator.fireInterval(r, t.element ?? null, {
            targetIndex: t.targetIndex,
            pluginPayload: t.pluginPayload,
          });
      }
      registerIntervalHandler(e, t) {
        this.coordinator.registerIntervalHandler(e, t);
      }
      getMetadata(e) {
        let t = this.resolveRole(e);
        return t ? this.coordinator.getTriggerMetadata(t) : null;
      }
      hasActions(e) {
        let t = this.resolveRole(e);
        return t ? this.coordinator.hasActions(t) : !1;
      }
      publishChannel(e, t, r) {
        this.coordinator.publishChannel(e, t, r);
      }
      cleanup() {
        for (let e of this.channels.values()) e.destroy();
        this.channels.clear();
      }
    },
    wf = "power2.out",
    dr = class {
      coordinator;
      proxy;
      setter;
      timelineId;
      element;
      isPreviewEnabled;
      constructor(e, t) {
        (this.coordinator = t),
          (this.proxy = { p: e.initialValue }),
          (this.timelineId = e.timelineId),
          (this.element = e.element ?? null),
          (this.isPreviewEnabled = e.isPreviewEnabled);
        let r = (e.smoothing ?? 0) / 1e3;
        (this.setter =
          r > 0
            ? e.animation.quickTo(this.proxy, "p", {
                duration: r,
                ease: wf,
                onUpdate: () => this.updateTimeline(this.proxy.p),
              })
            : null),
          this.updateTimeline(e.initialValue);
      }
      setProgress(e) {
        this.setter
          ? this.setter(e)
          : ((this.proxy.p = e), this.updateTimeline(e));
      }
      setImmediate(e) {
        this.setter
          ? this.setter(e, e)
          : ((this.proxy.p = e), this.updateTimeline(e));
      }
      destroy() {
        this.setter?.tween.kill();
      }
      updateTimeline(e) {
        this.isPreviewEnabled() &&
          this.coordinator.setContinuousProgress(
            this.timelineId,
            e,
            this.element
          );
      }
    };
});
var vi = O((gr) => {
  "use strict";
  Object.defineProperty(gr, "__esModule", { value: !0 });
  Object.defineProperty(gr, "ContinuousTriggerStrategy", {
    enumerable: !0,
    get: function () {
      return hr;
    },
  });
  var Of = Ye(),
    Af = Ti();
  function _f(n) {
    return n != null && "type" in n && n.type === "continuous";
  }
  var hr = class extends Of.BaseTriggerStrategy {
    continuousCleanups;
    triggerCleanupFunctions;
    coordinator;
    getTimelineIdForRole;
    constructor(e, t, r, o, s, i, a) {
      super(e, t, r),
        (this.continuousCleanups = o),
        (this.triggerCleanupFunctions = s),
        (this.coordinator = i),
        (this.getTimelineIdForRole = a);
    }
    bind(e, t, r) {
      let {
        interactionId: o,
        elements: s,
        triggerHandler: i,
        conditionalContext: a,
      } = r;
      for (let c of s) {
        if (!c) continue;
        if (a !== null) {
          a.behavior === "skip-to-end" && this.skipToEndState(t, c);
          continue;
        }
        let l = (f) => this.getTimelineIdForRole(t, f),
          u = new Af.ContinuousChannelManager(this.coordinator, l),
          d = i(e, c, r.eventManager, (f) => {
            if (_f(f)) {
              let p = f.setup(u),
                g = this.continuousCleanups.get(o);
              g || ((g = new Map()), this.continuousCleanups.set(o, g)),
                g.set(c, () => {
                  p(), u.cleanup();
                });
            }
          });
        if (d) {
          let f = this.triggerCleanupFunctions.get(o);
          f || ((f = new Map()), this.triggerCleanupFunctions.set(o, f));
          let p = f.get(c);
          p || ((p = new Set()), f.set(c, p)), p.add(d);
        }
      }
    }
  };
});
var wi = O((mr) => {
  "use strict";
  Object.defineProperty(mr, "__esModule", { value: !0 });
  Object.defineProperty(mr, "IX3", {
    enumerable: !0,
    get: function () {
      return bt;
    },
  });
  var de = K(),
    If = Cs(),
    Rf = li(),
    bi = wn(),
    Mf = ui(),
    Cf = fi(),
    Pf = pi(),
    J = re(),
    xf = gi(),
    Lf = mi(),
    kf = yi(),
    Nf = vi();
  function Ff(n) {
    if (n === !0) return !0;
    if (!Array.isArray(n)) return !1;
    let e = n[1];
    return (typeof e == "string" || Array.isArray(e)) && e.length > 0;
  }
  function Df(n) {
    let e = n[1].scrollTriggerConfig;
    return e?.split === !0 && Ff(e.pin);
  }
  var Vf = 200,
    Ei = 210,
    Si = "tl_pinonly_",
    yr = class {
      env;
      pluginReg;
      timelineDefs;
      interactions;
      triggeredElements;
      features;
      lastRoutedTimelineIds;
      lastActivatedRoles;
      releasedByTeardown;
      resolversHeld;
      triggerCleanupFunctions;
      continuousCleanups;
      conditionalPlaybackManager;
      triggerStrategies;
      windowSize;
      prevWindowSize;
      windowResizeSubscribers;
      debouncedWindowResize;
      bodyResizeObserver;
      triggerObservers;
      timelineRefCounts;
      interactionTimelineRefs;
      timelineToInteractionId;
      activeInteractionIds;
      reactiveCallbackQueues;
      debouncedReactiveCallback;
      pendingReactiveUpdates;
      reactiveExecutionContext;
      componentScopeSelectors;
      eventMgr;
      loadInteractions;
      coordinator;
      conditionEval;
      constructor(e) {
        (this.env = e),
          (this.pluginReg = new Pf.PluginRegistry()),
          (this.timelineDefs = new Map()),
          (this.interactions = new Map()),
          (this.triggeredElements = new Map()),
          (this.features = {}),
          (this.lastRoutedTimelineIds = new WeakMap()),
          (this.lastActivatedRoles = new WeakMap()),
          (this.releasedByTeardown = new Set()),
          (this.resolversHeld = new Set()),
          (this.triggerCleanupFunctions = new Map()),
          (this.continuousCleanups = new Map()),
          (this.windowSize = { w: 0, h: 0 }),
          (this.prevWindowSize = { w: 0, h: 0 }),
          (this.windowResizeSubscribers = new Set()),
          (this.debouncedWindowResize = (0, J.debounce)(() => {
            for (let t of this.windowResizeSubscribers) t();
          }, Vf)),
          (this.bodyResizeObserver = null),
          (this.triggerObservers = new Map()),
          (this.timelineRefCounts = new Map()),
          (this.interactionTimelineRefs = new Map()),
          (this.timelineToInteractionId = new Map()),
          (this.activeInteractionIds = new Set()),
          (this.reactiveCallbackQueues = new Map()),
          (this.pendingReactiveUpdates = new Map()),
          (this.reactiveExecutionContext = new Set()),
          (this.componentScopeSelectors = new Map()),
          (this.eventMgr = If.EventManager.getInstance()),
          (this.loadInteractions = []),
          (this.addEventListener = this.eventMgr.addEventListener.bind(
            this.eventMgr
          )),
          (this.emit = this.eventMgr.emit.bind(this.eventMgr)),
          (this.resolveTargets = (t, r, o) => {
            let s = o?.scope?.type === "component" ? o.scope : null,
              i = s?.componentId
                ? this.getComponentScopeSelector(s.componentId)
                : null,
              a = s?.variants?.length ? s.variants : null,
              c = o && r.interaction !== o ? { ...r, interaction: o } : r,
              l = this.resolveTargetsImpl(t, c, o, i),
              u = i ? !!this.pluginReg.getTargetResolver(t)?.isPageLevel : !1,
              d =
                i && r.triggerElement && !u
                  ? this.filterByInstance(l, i, r.triggerElement)
                  : l;
            return a && i && !u ? this.filterByVariant(d, i, a) : d;
          }),
          (this.isTargetDynamic = (t) =>
            !!this.pluginReg.getTargetResolver(t)?.isDynamic),
          (this.getInteractionForTimeline = (t) => {
            let r = this.timelineToInteractionId.get(t);
            if (r) return this.interactions.get(r);
          }),
          (this.getInteractionsForTimelines = (t) => {
            let r = [];
            for (let [o, s] of this.interactionTimelineRefs) {
              if (!this.activeInteractionIds.has(o)) continue;
              let i = !1;
              for (let c of t)
                if (s.has(c)) {
                  i = !0;
                  break;
                }
              if (!i) continue;
              let a = this.interactions.get(o);
              a && r.push(a);
            }
            return r;
          }),
          window.addEventListener("resize", this.debouncedWindowResize),
          (this.coordinator = new Rf.AnimationCoordinator(
            this.timelineDefs,
            this.pluginReg.getActionHandler.bind(this.pluginReg),
            this.pluginReg.getTargetResolver.bind(this.pluginReg),
            this.resolveTargets,
            this.getInteractionForTimeline,
            this.getInteractionsForTimelines,
            e
          )),
          (this.conditionEval = new Mf.ConditionEvaluator(
            this.pluginReg.getConditionEvaluator.bind(this.pluginReg)
          )),
          (this.conditionalPlaybackManager =
            new Cf.ConditionalPlaybackManager()),
          (this.triggerStrategies = new Map([
            [
              de.TimelineControlType.STANDARD,
              new xf.StandardTriggerStrategy(
                this.runTrigger.bind(this),
                this.runTimelineAction.bind(this),
                this.skipToEndState.bind(this),
                this.getTimelineIdsForRole.bind(this),
                this.resolveAssignedTimelineIds.bind(this),
                this.notifyRoleActivationObservers.bind(this),
                this.isInInteractionScope.bind(this),
                this.isRoleApplied.bind(this)
              ),
            ],
            [
              de.TimelineControlType.LOAD,
              new Lf.LoadTriggerStrategy(
                this.runTrigger.bind(this),
                this.runTimelineAction.bind(this),
                this.skipToEndState.bind(this),
                this.loadInteractions,
                this.coordinator.getTimeline.bind(this.coordinator)
              ),
            ],
            [
              de.TimelineControlType.SCROLL,
              new kf.ScrollTriggerStrategy(
                this.runTrigger.bind(this),
                this.runTimelineAction.bind(this),
                this.skipToEndState.bind(this),
                this.coordinator.setupScrollControls.bind(this.coordinator),
                this.coordinator.setupScrollDirectionPair.bind(this.coordinator)
              ),
            ],
            [
              de.TimelineControlType.CONTINUOUS,
              new Nf.ContinuousTriggerStrategy(
                this.runTrigger.bind(this),
                this.runTimelineAction.bind(this),
                this.skipToEndState.bind(this),
                this.continuousCleanups,
                this.triggerCleanupFunctions,
                this.coordinator,
                this.getTimelineIdForRole.bind(this)
              ),
            ],
          ])),
          (this.debouncedReactiveCallback = (0, J.debounce)(
            () => this.processPendingReactiveUpdates(),
            16,
            { leading: !1, trailing: !0, maxWait: 100 }
          ));
      }
      getCoordinator() {
        return this.coordinator;
      }
      setFeatures(e) {
        (this.features = { ...this.features, ...e }),
          this.coordinator.setRewindSharedRefire(
            this.features.timelineGroups === !0
          ),
          this.coordinator.setTimelineGroups(
            this.features.timelineGroups === !0
          );
      }
      addEventListener;
      emit;
      static async init(e) {
        return (this.instance = new yr(e)), this.instance;
      }
      async registerPlugin(e) {
        await this.pluginReg.registerPlugin(e);
      }
      register(e, t) {
        if (t?.length) {
          for (let r of t) this.timelineDefs.set(r.id, r);
          this.coordinator.invalidateReuseAliasIndex();
        }
        if (e?.length) {
          for (let r of e) {
            if (this.interactions.has(r.id)) {
              console.warn(
                `Interaction with ID ${r.id} already exists. Use update() to modify it.`
              );
              continue;
            }
            let o = this.withPinOnlyTimeline(r);
            this.interactions.set(o.id, o);
            let s = new Set();
            this.interactionTimelineRefs.set(o.id, s),
              this.conditionalPlaybackManager.setupConditionalContext(
                o,
                (i) => {
                  this.resolversHeld.add(o.id),
                    i?.behavior !== "skip-to-end" &&
                      this.activeInteractionIds.add(o.id);
                  for (let p of o.timelineIds ?? [])
                    s.add(p),
                      this.incrementTimelineRefCount(p),
                      this.timelineToInteractionId.set(p, o.id);
                  let a = new Set(),
                    c = new Set(),
                    l = new Set(o.timelineIds ?? []),
                    u = (p) =>
                      this.coordinator.getReuseAliasesForSource(p).some((g) => {
                        let h = this.timelineRefCounts.get(g) ?? 0,
                          y = l.has(g) ? 1 : 0;
                        return h - y > 0;
                      }),
                    d = (p) => {
                      if (
                        !(
                          (this.timelineRefCounts.get(p) ?? 0) <=
                            (l.has(p) ? 1 : 0) && !u(p)
                        )
                      ) {
                        a.add(p);
                        for (let h of this.coordinator.dissolveSharedGroupForTimeline(
                          p
                        ))
                          c.add(h);
                      }
                    };
                  for (let p of l) {
                    d(p);
                    let g = this.coordinator.resolveSourceTimelineId(p);
                    g !== p && d(g);
                  }
                  let f = (0, bi.analyzeSharedTimelineGroups)(
                    o,
                    this.timelineDefs,
                    this.resolveTargets,
                    this.pluginReg.getActionHandler.bind(this.pluginReg),
                    this.coordinator.isDynamicTimeline.bind(this.coordinator),
                    this.features.timelineGroups
                      ? (p) =>
                          this.pluginReg
                            .getTargetResolver(p)
                            ?.instanceSharingKey?.(p)
                      : void 0
                  );
                  for (let p of f)
                    p.members.some((g) => a.has(g)) ||
                      this.coordinator.registerSharedGroup(
                        p.primary,
                        p.members
                      );
                  for (let p of o.timelineIds ?? [])
                    c.has(p) || this.coordinator.createTimeline(p, o);
                  for (let p of o.triggers ?? []) this.bindTrigger(p, o, i);
                  this.recomputeFlipEaseForOwnSources(o);
                },
                () => {
                  this.cleanupInteractionAnimations(o.id);
                }
              );
          }
          for (let r of this.loadInteractions) r();
          if (
            ((this.loadInteractions.length = 0),
            this.coordinator.getScrollTriggers().size > 0)
          ) {
            this.windowResizeSubscribers.add(() => {
              (this.windowSize.h = window.innerHeight),
                (this.windowSize.w = window.innerWidth);
            });
            let r = (0, J.debounce)(
                () => {
                  (this.prevWindowSize.h = this.windowSize.h),
                    (this.prevWindowSize.w = this.windowSize.w);
                },
                Ei,
                { leading: !0, trailing: !1 }
              ),
              o = (0, J.debounce)(() => {
                if (
                  !(
                    this.windowSize.h !== this.prevWindowSize.h ||
                    this.windowSize.w !== this.prevWindowSize.w
                  )
                )
                  for (let a of this.coordinator.getScrollTriggers().values())
                    a.refresh();
              }, Ei),
              s = (i) => {
                for (let a of i) a.target === document.body && (r(), o());
              };
            (this.bodyResizeObserver = new ResizeObserver(s)),
              document.body && this.bodyResizeObserver.observe(document.body);
          }
        }
        return this;
      }
      withPinOnlyTimeline(e) {
        if (e.timelineIds?.length || !e.triggers?.some(Df)) return e;
        let t = `${Si}${e.id}`;
        return (
          this.timelineDefs.has(t) ||
            (this.timelineDefs.set(t, {
              id: t,
              deleted: !1,
              pageId: "",
              actions: [],
            }),
            this.coordinator.invalidateReuseAliasIndex()),
          { ...e, timelineIds: [t] }
        );
      }
      remove(e) {
        let t = Array.isArray(e) ? e : [e];
        for (let r of t) {
          if (!this.interactions.has(r)) {
            console.warn(
              `Interaction with ID ${r} not found, skipping removal.`
            );
            continue;
          }
          this.cleanupTriggerObservers(r),
            this.unbindAllTriggers(r),
            this.cleanupContinuousControlsForInteraction(r);
          let o = this.decrementTimelineReferences(r);
          this.cleanupUnusedTimelines(o),
            this.timelineDefs.delete(`${Si}${r}`) &&
              this.coordinator.invalidateReuseAliasIndex();
          let s = this.interactions.get(r);
          for (let c of s?.triggers ?? [])
            this.lastRoutedTimelineIds.delete(c),
              this.lastActivatedRoles.delete(c),
              (0, de.resetPageLevelTriggerState)(c);
          this.interactions.delete(r),
            this.triggeredElements.delete(r),
            this.interactionTimelineRefs.delete(r),
            this.activeInteractionIds.delete(r),
            s && this.recomputeFlipEaseForOwnSources(s),
            this.conditionalPlaybackManager.cleanup(r);
          let i = this.resolversHeld.delete(r),
            a = this.releasedByTeardown.delete(r);
          i && !a && this.releaseTargetResolvers(r);
        }
        return this;
      }
      releaseTargetResolvers(e) {
        for (let { implementation: t } of this.pluginReg
          .getExtensions("targetResolver")
          .values())
          try {
            t.release?.(e);
          } catch (r) {
            console.error("Error releasing target resolver:", e, r);
          }
      }
      update(e, t) {
        let r = Array.isArray(e) ? e : [e],
          o = t ? (Array.isArray(t) ? t : [t]) : [];
        o.length && this.register([], o);
        for (let s of r) {
          let { id: i } = s;
          if (!this.interactions.has(i)) {
            console.warn(
              `Interaction with ID ${i} not found, registering as new.`
            ),
              this.register([s], []);
            continue;
          }
          this.remove(i), this.register([s], []);
        }
        return this;
      }
      destroyTimelineInstance(e) {
        this.coordinator.destroy(e);
        let t = `st_${e}_`;
        for (let r of [...this.coordinator.getScrollTriggers().keys()])
          r.startsWith(t) && this.coordinator.releaseScrollTrigger(r);
      }
      cleanupUnusedTimelines(e) {
        let t = new Set();
        for (let r of e)
          this.timelineDefs.get(r)?.reuse?.sourceTimelineId &&
            t.add(this.coordinator.resolveSourceTimelineId(r));
        for (let r of e)
          this.destroyTimelineInstance(r), this.timelineDefs.delete(r);
        this.coordinator.invalidateReuseAliasIndex();
        for (let r of t)
          e.has(r) || this.coordinator.recomputeFlipEaseForSource(r);
      }
      destroy() {
        let e = Array.from(this.interactions.keys());
        this.remove(e),
          (this.loadInteractions.length = 0),
          this.env.win.ScrollTrigger &&
            (this.env.win.ScrollTrigger.getAll().forEach((t) => t.kill()),
            this.bodyResizeObserver?.disconnect(),
            (this.bodyResizeObserver = null)),
          this.coordinator.destroyMarkerFocus(),
          window.removeEventListener("resize", this.debouncedWindowResize),
          this.cleanupAllContinuousControls();
        try {
          this.debouncedReactiveCallback.cancel();
        } catch (t) {
          console.error(
            "Error canceling debounced callback during destroy:",
            t
          );
        }
        this.pendingReactiveUpdates.clear(),
          this.reactiveCallbackQueues.clear(),
          this.reactiveExecutionContext.clear(),
          this.conditionEval.disposeSharedObservers(),
          this.conditionalPlaybackManager.destroy(),
          this.windowResizeSubscribers.clear(),
          this.timelineDefs.clear(),
          this.coordinator.invalidateReuseAliasIndex(),
          this.interactions.clear(),
          this.triggeredElements.clear(),
          this.triggerCleanupFunctions.clear(),
          this.triggerObservers.clear(),
          this.interactionTimelineRefs.clear(),
          this.activeInteractionIds.clear(),
          this.releasedByTeardown.clear(),
          this.resolversHeld.clear(),
          this.timelineToInteractionId.clear(),
          this.componentScopeSelectors.clear();
      }
      bindTrigger(e, t, r) {
        let o = t.id,
          s = this.pluginReg.getTriggerHandler(e),
          i = e[1];
        if (!s) {
          console.warn("No trigger handler:", e[0]);
          return;
        }
        let a = this.triggerCleanupFunctions.get(o) || new Map();
        this.triggerCleanupFunctions.set(o, a);
        let { delay: c = 0, controlType: l } = i,
          u = (0, J.toSeconds)(c),
          d = this.eventMgr,
          f = e[2],
          p = [];
        f && (p = this.resolveTargets(f, { trigger: e }, t));
        let g =
            l && (0, J.isValidControlType)(l)
              ? l
              : de.TimelineControlType.STANDARD,
          h = this.triggerStrategies.get(g);
        h
          ? h.bind(e, t, {
              interactionId: o,
              elements: p,
              triggerHandler: s,
              eventManager: d,
              conditionalContext: r,
              cleanupMap: a,
              delay: u || 0,
            })
          : console.warn("No strategy found for control type:", l),
          i.conditionalLogic && this.setupTriggerReactiveMonitoring(e, t);
      }
      setupTriggerReactiveMonitoring(e, t) {
        let { conditionalLogic: r } = e[1];
        if (!r) return;
        let o = `${t.id}:${t.triggers.indexOf(e)}`;
        try {
          let s = this.conditionEval.observeConditionsForTrigger(
              r.conditions,
              async () => {
                await this.executeReactiveCallbackSafely(t.id, o, async () => {
                  if (
                    e[1].assignedInstances !== void 0 &&
                    !this.lastRoutedTimelineIds.has(e)
                  )
                    return;
                  let c =
                    (await this.conditionEval.evaluateConditionsForTrigger(
                      r.conditions,
                      t
                    ))
                      ? r.ifTrue
                      : r.ifFalse;
                  if (c) {
                    let l = this.triggeredElements.get(t.id);
                    if (!l) return;
                    let u = this.features.timelineGroups === !0,
                      d =
                        u && (0, bi.triggerRoutesByCallbackRole)(e[0], e[1])
                          ? void 0
                          : this.resolveAssignedTimelineIds(e, t);
                    if (d?.length === 0) return;
                    let f = u ? this.lastRoutedTimelineIds.get(e) : void 0,
                      p = (h) => (u ? f?.get(h) : d ?? t.timelineIds ?? []),
                      g = [];
                    for (let h of l)
                      for (let y of p(h) ?? [])
                        g.push({
                          timelineId: y,
                          element: h,
                          action: "pause-reset",
                        });
                    await this.executeTimelineOperationsAsync(g),
                      l.forEach((h) => {
                        let y = u ? p(h) : d;
                        if (u && !y) return;
                        let { notifyObservers: w, settle: b } =
                          this.makeRoleActivationHooks(t, e, h);
                        this.executeConditionalOutcome(c, h, t, y, b, w);
                      });
                  }
                });
              }
            ),
            i = this.triggerObservers.get(t.id);
          i || ((i = new Map()), this.triggerObservers.set(t.id, i)),
            i.set(o, s);
        } catch (s) {
          console.error("Error setting up trigger reactive monitoring:", s);
        }
      }
      async executeReactiveCallbackSafely(e, t, r) {
        this.reactiveExecutionContext.has(t) ||
          (this.pendingReactiveUpdates.set(t, r),
          this.debouncedReactiveCallback());
      }
      async processPendingReactiveUpdates() {
        if (this.pendingReactiveUpdates.size === 0) return;
        let e = new Map(this.pendingReactiveUpdates);
        this.pendingReactiveUpdates.clear();
        let t = new Map();
        for (let [r, o] of e) {
          let s = r.split(":")[0];
          t.has(s) || t.set(s, []),
            t.get(s).push({ triggerKey: r, callback: o });
        }
        for (let [r, o] of t)
          await this.processInteractionReactiveUpdates(r, o);
      }
      async processInteractionReactiveUpdates(e, t) {
        let r = this.reactiveCallbackQueues.get(e);
        if (r)
          try {
            await r;
          } catch (s) {
            console.error("Error waiting for pending reactive callback:", s);
          }
        let o = this.executeInteractionUpdates(t);
        this.reactiveCallbackQueues.set(e, o);
        try {
          await o;
        } finally {
          this.reactiveCallbackQueues.get(e) === o &&
            this.reactiveCallbackQueues.delete(e);
        }
      }
      async executeInteractionUpdates(e) {
        for (let { triggerKey: t, callback: r } of e) {
          this.reactiveExecutionContext.add(t);
          try {
            await r();
          } catch (o) {
            console.error("Error in reactive callback for %s:", t, o);
          } finally {
            this.reactiveExecutionContext.delete(t);
          }
        }
      }
      async executeTimelineOperationsAsync(e) {
        if (e.length)
          return new Promise((t) => {
            Promise.resolve().then(() => {
              e.forEach(({ timelineId: r, element: o, action: s }) => {
                try {
                  if (!this.timelineDefs.has(r)) {
                    console.warn(`Timeline ${r} not found, skipping operation`);
                    return;
                  }
                  if (!o.isConnected) {
                    console.warn(
                      "Element no longer in DOM, skipping timeline operation"
                    );
                    return;
                  }
                  switch (s) {
                    case "pause-reset":
                      this.coordinator.pause(r, o, 0);
                      break;
                    default:
                      console.warn(`Unknown timeline action: ${s}`);
                  }
                } catch (i) {
                  console.error(
                    "Error executing timeline operation: %s, %s",
                    s,
                    r,
                    i
                  );
                }
              }),
                t();
            });
          });
      }
      getTimelineIdsForRole(e, t) {
        let r = e.timelineIds ?? [],
          o = r.filter(
            (s) => this.timelineDefs.get(s)?.triggerMetadata?.role === t
          );
        if (o.length === 0 && r.length > 0) {
          let s = r
            .map(
              (i) => this.timelineDefs.get(i)?.triggerMetadata?.role || "none"
            )
            .join(", ");
          console.warn(
            `IX3: No timelines found for role '${t}' in interaction '${e.id}'. Available roles: [${s}]`
          );
        }
        return o;
      }
      getTimelineIdForRole(e, t) {
        return this.getTimelineIdsForRole(e, t)[0];
      }
      getTimelineIdsForGroup(e, t) {
        return (e.timelineIds ?? []).filter(
          (r) => this.timelineDefs.get(r)?.groupId === t
        );
      }
      resolveAssignedTimelineIds(e, t) {
        let r = e[1];
        if (r.assignedGroupId === null) return [];
        if (r.assignedGroupId)
          return this.getTimelineIdsForGroup(t, r.assignedGroupId);
        if (r.assignedTimelineRole)
          return this.getTimelineIdsForRole(t, r.assignedTimelineRole);
      }
      hasRoleActivationObserver(e) {
        for (let t of e.triggers ?? [])
          if (this.pluginReg.getRoleActivationObserver(t[0])) return !0;
        return !1;
      }
      notifyRoleActivationObservers(e, t, r, o, s, i) {
        let a = this.triggerCleanupFunctions.get(e.id);
        if (!(!a || (i && a !== i)))
          for (let c of e.triggers ?? []) {
            let l = this.pluginReg.getRoleActivationObserver(c[0]);
            if (l)
              try {
                let u = c[2],
                  d = u
                    ? this.resolveTargets(
                        u,
                        s ? { trigger: c, triggerElement: s } : { trigger: c },
                        e
                      )
                    : [];
                if (d.length === 0) continue;
                let f = l(t, {
                  elements: d,
                  trigger: c,
                  causeTrigger: o,
                  causeElement: s,
                });
                f && r.push(f);
              } catch (u) {
                console.error(
                  "Error notifying role activation observer (target resolution or observer):",
                  c[0],
                  u
                );
              }
          }
      }
      isRoleApplied(e, t, r, o) {
        let s = !1;
        for (let i of e.triggers ?? []) {
          let a = this.pluginReg.getRoleAppliedQuery(i[0]),
            c = i[2];
          if (!(!a || !c))
            try {
              let l = this.resolveTargets(
                c,
                { trigger: i, triggerElement: o },
                e
              );
              if (l.length === 0) continue;
              let u = a(t, {
                elements: l,
                trigger: i,
                causeTrigger: r,
                causeElement: o,
              });
              if (u === !1) return !1;
              u === !0 && (s = !0);
            } catch (l) {
              return (
                console.error(
                  "Error asking role applied query (target resolution or query):",
                  i[0],
                  l
                ),
                !1
              );
            }
        }
        return s;
      }
      makeRoleActivationHooks(e, t, r) {
        let { assignedGroupId: o, assignedTimelineRole: s } = t[1],
          i =
            this.lastActivatedRoles.get(t)?.get(r) ??
            (o === null || o ? void 0 : s);
        if (!i || !this.hasRoleActivationObserver(e)) return {};
        let a = [],
          c = this.triggerCleanupFunctions.get(e.id);
        return {
          notifyObservers: () => {
            this.notifyRoleActivationObservers(e, i, a, t, r, c);
          },
          settle: () => {
            for (let l of a)
              try {
                l();
              } catch (u) {
                console.error("Error in role activation settle callback:", u);
              }
          },
        };
      }
      async runTrigger(e, t, r, o, s, i) {
        let a = i?.onComplete,
          c = i?.role,
          l = 0,
          u = !1,
          d = [],
          f = () => {
            if (!u) {
              u = !0;
              try {
                a?.();
              } catch (_) {
                console.error("Error in activation completion callback:", _);
              }
              for (let _ of d)
                try {
                  _();
                } catch (A) {
                  console.error("Error in role activation settle callback:", A);
                }
            }
          };
        if (window.__wf_ix3) {
          f();
          return;
        }
        if (o?.length === 0) {
          this.lastRoutedTimelineIds.get(e)?.delete(t),
            this.lastActivatedRoles.get(e)?.delete(t),
            f();
          return;
        }
        let p = e[1],
          g = this.triggeredElements.get(r);
        g || this.triggeredElements.set(r, (g = new Set())), g.add(t);
        let h = this.interactions.get(r);
        if (!h || !h.triggers.includes(e)) {
          f();
          return;
        }
        let y = o ?? h.timelineIds ?? [];
        if (y.length === 0) {
          f();
          return;
        }
        l = y.length;
        let w = this.lastRoutedTimelineIds.get(e);
        w || this.lastRoutedTimelineIds.set(e, (w = new WeakMap())),
          w.set(t, y);
        let b = this.lastActivatedRoles.get(e);
        b || this.lastActivatedRoles.set(e, (b = new WeakMap())),
          c ? b.set(t, c) : b.delete(t);
        let m = !1,
          E = this.triggerCleanupFunctions.get(h.id),
          v = () => {
            m ||
              !c ||
              ((m = !0), this.notifyRoleActivationObservers(h, c, d, e, t, E));
          },
          T = a != null || (c != null && this.hasRoleActivationObserver(h)),
          S = () =>
            T
              ? () => {
                  --l <= 0 && f();
                }
              : void 0;
        try {
          if (p.conditionalLogic)
            try {
              let A = (await this.conditionEval.evaluateConditionsForTrigger(
                p.conditionalLogic.conditions,
                h
              ))
                ? p.conditionalLogic.ifTrue
                : p.conditionalLogic.ifFalse;
              A
                ? this.executeConditionalOutcome(A, t, h, y, T ? f : void 0, v)
                : f();
            } catch (_) {
              console.error("Error evaluating trigger conditional logic:", _);
              let A = S();
              y.forEach((R) => this.runTimelineAction(R, p, t, s, A, v));
            }
          else {
            let _ = S();
            y.forEach((A) => this.runTimelineAction(A, p, t, s, _, v));
          }
        } catch (_) {
          console.error("Error in trigger execution:", _), f();
        }
      }
      skipToEndState(e, t, r, o, s, i) {
        (o ?? e.timelineIds ?? []).forEach((c) => {
          let l =
              s ?? (r ? this.getEffectivePlaybackConfig(c, r).control : void 0),
            u = this.features.timelineGroups === !0,
            d = u ? void 0 : this.coordinator.getTimeline(c, t);
          if (
            (!u && !d) ||
            l === "pause" ||
            l === "stop" ||
            l === "none" ||
            ((d ??= this.coordinator.getTimeline(c, t)), !d)
          )
            return;
          let f;
          switch (l) {
            case "reverse":
            case "reverseFlipEase":
              f = 0;
              break;
            case "togglePlayReverse":
            case "togglePlayReverseFlipEase":
              f = Math.round(1 - d.totalProgress());
              break;
            case "resume":
              f = d.reversed() ? 0 : 1;
              break;
            case "play":
            case "restart":
            case void 0:
              f = 1;
              break;
            default: {
              let p = l;
              f = 1;
              break;
            }
          }
          i?.(), this.coordinator.setTotalProgress(c, f, t ?? null);
        });
      }
      executeConditionalOutcome(e, t, r, o, s, i) {
        let {
            control: a,
            targetTimelineId: c,
            speed: l,
            jump: u,
            delay: d = 0,
          } = e,
          f = (0, J.toSeconds)(d);
        if (a === "none") {
          s?.();
          return;
        }
        let p = r.timelineIds ?? [],
          g;
        if (c) {
          if (!p.includes(c)) {
            console.warn(
              `Target timeline '${c}' not found in interaction '${
                r.id
              }'. Available timelines: ${p.join(", ")}`
            ),
              s?.();
            return;
          }
          g = [c];
        } else g = p;
        if (o) {
          let b = new Set(o);
          g = g.filter((m) => b.has(m));
        }
        if (g.length === 0) {
          s?.();
          return;
        }
        let h = g.length,
          y = s
            ? () => {
                --h <= 0 && s();
              }
            : void 0,
          w = () => {
            a !== "pause" && a !== "stop" && i?.(),
              g.forEach((b) => {
                l !== void 0 &&
                  (this.features.timelineGroups !== !0 ||
                    (a !== "pause" && a !== "stop")) &&
                  this.coordinator.setTimeScale(b, l, t);
                let m = (0, J.toSeconds)(u);
                switch (a) {
                  case "play":
                    this.coordinator.play(b, t, m);
                    break;
                  case "pause":
                    this.coordinator.pause(b, t, m);
                    break;
                  case "resume":
                    this.coordinator.resume(b, t, m);
                    break;
                  case "reverse":
                  case "reverseFlipEase":
                    this.coordinator.reverse(b, t, m);
                    break;
                  case "restart":
                    this.coordinator.restart(b, t);
                    break;
                  case "stop":
                    this.coordinator.pause(b, t, m);
                    break;
                  case "togglePlayReverse":
                  case "togglePlayReverseFlipEase":
                    this.coordinator.togglePlayReverse(b, t);
                    break;
                  default: {
                    this.coordinator.restart(b, t);
                    let E = a;
                    break;
                  }
                }
                y && this.notifyOnTimelineSettled(b, t, a, y);
              });
          };
        f
          ? setTimeout(() => {
              w();
            }, f * 1e3)
          : w();
      }
      getEffectivePlaybackConfig(e, t) {
        let r = this.timelineDefs.get(e);
        if (
          r &&
          (this.features.timelineGroups === !0
            ? r.triggerMetadata?.role != null
            : r.triggerMetadata)
        ) {
          let s = r.settings;
          return {
            control: s?.control,
            delay: s?.delay,
            jump: s?.jump,
            speed: s?.speed,
          };
        }
        let o =
          t.controlType && (0, J.isValidControlType)(t.controlType)
            ? t.controlType
            : de.TimelineControlType.STANDARD;
        if (r?.groupId && o === de.TimelineControlType.STANDARD) {
          let s = r.settings;
          return {
            control: t.control,
            delay: void 0,
            jump: s?.jump,
            speed: s?.speed,
          };
        }
        return {
          control: t.control,
          delay: void 0,
          jump: t.jump,
          speed: t.speed,
        };
      }
      runTimelineAction(e, t, r, o, s, i) {
        let {
            control: a,
            delay: c,
            jump: l,
            speed: u,
          } = this.getEffectivePlaybackConfig(e, t),
          d = o ?? a,
          f = this.timelineDefs.get(e);
        if (f?.reuse) {
          let y = f.reuse.sourceTimelineId;
          if (!this.timelineDefs.has(y)) {
            console.warn(`Timeline reuse: source '${y}' not found for '${e}'`),
              s?.();
            return;
          }
          e = y;
        }
        let p = () => {
            let y = this.features.timelineGroups === !0;
            if (y && d === "none") return;
            (!y || (d !== "pause" && d !== "stop")) &&
              this.coordinator.setTimeScale(e, u ?? 1, r);
            let w = (0, J.toSeconds)(l);
            switch (d) {
              case "play":
                this.coordinator.play(e, r, w);
                break;
              case "pause":
                this.coordinator.pause(e, r, w);
                break;
              case "resume":
                this.coordinator.resume(e, r, w);
                break;
              case "reverse":
              case "reverseFlipEase":
                this.coordinator.reverse(e, r, w);
                break;
              case "restart":
                this.coordinator.restart(e, r);
                break;
              case "togglePlayReverse":
              case "togglePlayReverseFlipEase":
                this.coordinator.togglePlayReverse(e, r);
                break;
              case "stop":
                this.coordinator.pause(e, r, w);
                break;
              case "none":
                break;
              case void 0:
                this.coordinator.restart(e, r);
                break;
              default: {
                let b = d;
                this.coordinator.restart(e, r);
                break;
              }
            }
          },
          g =
            s || i
              ? () => {
                  d !== "none" && d !== "pause" && d !== "stop" && i?.(),
                    p(),
                    s && this.notifyOnTimelineSettled(e, r, d, s);
                }
              : p,
          h = (0, J.toSeconds)(c);
        h && h > 0 ? setTimeout(g, h * 1e3) : g();
      }
      notifyOnTimelineSettled(e, t, r, o) {
        if (r === "pause" || r === "stop" || r === "none") {
          o();
          return;
        }
        let s = this.coordinator.getTimeline(e, t);
        if (!s) {
          o();
          return;
        }
        let i = s.reversed() ? "onReverseComplete" : "onComplete",
          a = i === "onReverseComplete" ? 0 : 1;
        if (!s.isActive() && s.totalProgress() === a) {
          o();
          return;
        }
        let c = s.eventCallback(i),
          l = !1,
          u,
          d = function (...f) {
            if (l) {
              c?.apply(this, f);
              return;
            }
            (l = !0), u?.(), s.eventCallback(i, c ?? null);
            try {
              c?.apply(this, f);
            } catch (p) {
              console.error(
                "Error in chained timeline completion callback:",
                p
              );
            }
            o();
          };
        s.eventCallback(i, d),
          (u = this.coordinator.registerCleanup(
            e,
            () => {
              l ||
                ((l = !0),
                s.eventCallback(i) === d && s.eventCallback(i, c ?? null),
                o());
            },
            t
          ));
      }
      resolveTargets;
      isTargetDynamic;
      getComponentScopeSelector(e) {
        let t = this.componentScopeSelectors.get(e);
        return (
          t ||
            ((t = `[data-wf-component-id="${CSS.escape(e)}"]`),
            this.componentScopeSelectors.set(e, t)),
          t
        );
      }
      resolveTargetsImpl(e, t, r, o) {
        let [s, i, a] = e;
        if (i === "*" && a && a.filterBy) {
          let f = this.resolveUniversalSelectorOptimized(a, t, r, o);
          if (f) return f;
        }
        let c = this.pluginReg.getTargetResolver([s, i]);
        if (!c) return [];
        let l = c.resolve([s, i], t),
          u = o && !c.isPageLevel ? this.filterByScope(l, o) : l;
        if (!u.length || !a || a.relationship === "none" || !a.filterBy)
          return u;
        let d =
          t.anchorFilterToTrigger && t.triggerElement
            ? [t.triggerElement]
            : this.resolveTargetsImpl(a.filterBy, t, r, o);
        return this.applyRelationshipFilter(
          u,
          a.relationship,
          d,
          a.firstMatchOnly
        );
      }
      resolveUniversalSelectorOptimized(e, t, r, o) {
        if (!e.filterBy) return null;
        let s =
            t.anchorFilterToTrigger && t.triggerElement
              ? [t.triggerElement]
              : this.resolveTargetsImpl(e.filterBy, t, r, o),
          i = s.length;
        if (!i) return [];
        let a = !!e.firstMatchOnly;
        switch (e.relationship) {
          case "direct-child-of": {
            let c = [];
            for (let l = 0; l < i; l++) {
              let u = s[l];
              if (!u) continue;
              let d = u.children;
              for (let f = 0; f < d.length; f++)
                if ((c.push(d[f]), a)) return c;
            }
            return c;
          }
          case "within": {
            let c = [];
            for (let l = 0; l < i; l++) {
              let u = s[l];
              if (!u) continue;
              let d = u.querySelectorAll("*");
              for (let f = 0; f < d.length; f++)
                if ((c.push(d[f]), a)) return c;
            }
            return c;
          }
          case "direct-parent-of": {
            let c = new Set(),
              l = [];
            for (let u = 0; u < i; u++) {
              let d = s[u];
              if (!d) continue;
              let f = d.parentElement;
              if (f && !c.has(f) && (c.add(f), l.push(f), a)) break;
            }
            return o ? this.filterByScope(l, o) : l;
          }
          case "next-sibling-of": {
            let c = [];
            for (let l = 0; l < i; l++) {
              let u = s[l];
              if (!u) continue;
              let d = u.nextElementSibling;
              if (d && (c.push(d), a)) break;
            }
            return o ? this.filterByScope(c, o) : c;
          }
          case "prev-sibling-of": {
            let c = [];
            for (let l = 0; l < i; l++) {
              let u = s[l];
              if (!u) continue;
              let d = u.previousElementSibling;
              if (d && (c.push(d), a)) break;
            }
            return o ? this.filterByScope(c, o) : c;
          }
          case "next-to": {
            let c = new Set(),
              l = [];
            for (let u = 0; u < i; u++) {
              let d = s[u];
              if (!d) continue;
              let f = d.parentElement;
              if (f) {
                let p = f.children;
                for (let g = 0; g < p.length; g++) {
                  let h = p[g];
                  if (h !== d && !c.has(h) && (c.add(h), l.push(h), a)) break;
                }
                if (a && l.length) break;
              }
            }
            return o ? this.filterByScope(l, o) : l;
          }
          case "contains": {
            let c = new Set(),
              l = [];
            for (let u = 0; u < i; u++) {
              let d = s[u];
              if (!d) continue;
              let f = d.parentElement;
              for (; f && !(c.has(f) || (c.add(f), l.push(f), a)); )
                f = f.parentElement;
              if (a && l.length) break;
            }
            return o ? this.filterByScope(l, o) : l;
          }
          default:
            return null;
        }
      }
      applyRelationshipFilter(e, t, r, o) {
        if (!e.length || !r.length) return [];
        if (t === "none") return e;
        let s = [],
          i = new Set();
        switch (t) {
          case "direct-child-of": {
            let a = new Set(r);
            for (let c = 0; c < e.length; c++) {
              let l = e[c];
              if (
                !i.has(l) &&
                l.parentElement &&
                a.has(l.parentElement) &&
                (i.add(l), s.push(l), o)
              )
                return s;
            }
            return s;
          }
          case "direct-parent-of": {
            let a = new Set();
            for (let c = 0; c < r.length; c++) {
              let l = r[c].parentElement;
              l && a.add(l);
            }
            for (let c = 0; c < e.length; c++) {
              let l = e[c];
              if (!i.has(l) && a.has(l) && (i.add(l), s.push(l), o)) return s;
            }
            return s;
          }
          case "next-sibling-of": {
            let a = new Set(r);
            for (let c = 0; c < e.length; c++) {
              let l = e[c];
              if (i.has(l)) continue;
              let u = l.previousElementSibling;
              if (u && a.has(u) && (i.add(l), s.push(l), o)) return s;
            }
            return s;
          }
          case "prev-sibling-of": {
            let a = new Set(r);
            for (let c = 0; c < e.length; c++) {
              let l = e[c];
              if (i.has(l)) continue;
              let u = l.nextElementSibling;
              if (u && a.has(u) && (i.add(l), s.push(l), o)) return s;
            }
            return s;
          }
          case "next-to": {
            let a = new Set(r),
              c = new Map();
            for (let l = 0; l < r.length; l++) {
              let u = r[l].parentElement;
              u && c.set(u, (c.get(u) ?? 0) + 1);
            }
            for (let l = 0; l < e.length; l++) {
              let u = e[l];
              if (i.has(u) || !u.parentElement) continue;
              let d = c.get(u.parentElement);
              if (d && !(a.has(u) && d <= 1) && (i.add(u), s.push(u), o))
                return s;
            }
            return s;
          }
          case "within": {
            let a = new Set(r);
            for (let c = 0; c < e.length; c++) {
              let l = e[c];
              if (i.has(l)) continue;
              let u = l.parentElement;
              for (; u; ) {
                if (a.has(u)) {
                  if ((i.add(l), s.push(l), o)) return s;
                  break;
                }
                u = u.parentElement;
              }
            }
            return s;
          }
          case "contains": {
            let a = new Set();
            for (let c = 0; c < r.length; c++) {
              let l = r[c].parentElement;
              for (; l && !a.has(l); ) a.add(l), (l = l.parentElement);
            }
            for (let c = 0; c < e.length; c++) {
              let l = e[c];
              if (!i.has(l) && a.has(l) && (i.add(l), s.push(l), o)) return s;
            }
            return s;
          }
          default:
            return [];
        }
      }
      filterByInstance(e, t, r) {
        if (!e.length) return e;
        let o = r.closest(t);
        if (!o) return e;
        let s = -1;
        for (let a = 0; a < e.length; a++)
          if (e[a]?.closest(t) !== o) {
            s = a;
            break;
          }
        if (s === -1) return e;
        let i = e.slice(0, s);
        for (let a = s + 1; a < e.length; a++) {
          let c = e[a];
          c?.closest(t) === o && i.push(c);
        }
        return i;
      }
      filterByScope(e, t) {
        if (!e.length) return e;
        let r = -1;
        for (let s = 0; s < e.length; s++)
          if (!e[s]?.closest(t)) {
            r = s;
            break;
          }
        if (r === -1) return e;
        let o = e.slice(0, r);
        for (let s = r + 1; s < e.length; s++) {
          let i = e[s];
          i?.closest(t) && o.push(i);
        }
        return o;
      }
      filterByVariant(e, t, r) {
        if (!e.length) return e;
        let o = (a) => {
            let c = a.closest(t);
            if (!c) return !1;
            let l = c.getAttribute("data-wf-variant-state");
            return l != null && r.includes(l);
          },
          s = -1;
        for (let a = 0; a < e.length; a++) {
          let c = e[a];
          if (!c || !o(c)) {
            s = a;
            break;
          }
        }
        if (s === -1) return e;
        let i = e.slice(0, s);
        for (let a = s + 1; a < e.length; a++) {
          let c = e[a];
          c && o(c) && i.push(c);
        }
        return i;
      }
      isInInteractionScope(e, t) {
        let r = e.scope;
        if (r?.type !== "component" || !r.componentId) return !0;
        let o = this.getComponentScopeSelector(r.componentId);
        return (
          (r.variants?.length
            ? this.filterByVariant([t], o, r.variants)
            : this.filterByScope([t], o)
          ).length > 0
        );
      }
      getInteractionForTimeline;
      getInteractionsForTimelines;
      recomputeFlipEaseForOwnSources(e) {
        if (this.features.timelineGroups !== !0) return;
        let t = new Set();
        for (let r of e.timelineIds ?? [])
          this.timelineDefs.has(r) &&
            t.add(this.coordinator.resolveSourceTimelineId(r));
        for (let r of t) this.coordinator.recomputeFlipEaseForSource(r);
      }
      incrementTimelineRefCount(e) {
        let t = this.timelineRefCounts.get(e) || 0;
        this.timelineRefCounts.set(e, t + 1);
      }
      decrementTimelineRefCount(e) {
        let t = this.timelineRefCounts.get(e) || 0,
          r = Math.max(0, t - 1);
        return this.timelineRefCounts.set(e, r), r;
      }
      decrementTimelineReferences(e) {
        let t = new Set(),
          r = this.interactionTimelineRefs.get(e);
        if (!r) return t;
        for (let o of r) this.decrementTimelineRefCount(o) === 0 && t.add(o);
        return t;
      }
      unbindAllTriggers(e) {
        let t = this.triggerCleanupFunctions.get(e);
        if (t) {
          for (let [, r] of t)
            for (let o of r)
              try {
                o();
              } catch (s) {
                console.error("Error during trigger cleanup:", s);
              }
          this.triggerCleanupFunctions.delete(e);
        }
      }
      cleanupTriggerObservers(e) {
        let t = this.triggerObservers.get(e);
        if (t) {
          for (let [r, o] of t) {
            try {
              o();
            } catch (s) {
              console.error("Error during trigger observer cleanup:", s);
            }
            this.pendingReactiveUpdates.delete(r),
              this.reactiveExecutionContext.delete(r);
          }
          this.reactiveCallbackQueues.delete(e),
            this.triggerObservers.delete(e);
        }
      }
      cleanupContinuousControlsForInteraction(e) {
        let t = this.continuousCleanups.get(e);
        if (t) {
          for (let [, r] of t)
            try {
              r();
            } catch (o) {
              console.error("Error during continuous control cleanup:", o);
            }
          this.continuousCleanups.delete(e);
        }
      }
      cleanupAllContinuousControls() {
        for (let [, e] of this.continuousCleanups)
          for (let [, t] of e)
            try {
              t();
            } catch (r) {
              console.error("Error during continuous control cleanup:", r);
            }
        this.continuousCleanups.clear();
      }
      cleanupInteractionAnimations(e) {
        this.unbindAllTriggers(e),
          this.activeInteractionIds.delete(e),
          this.cleanupContinuousControlsForInteraction(e);
        let t = this.interactionTimelineRefs.get(e);
        if (t)
          for (let o of t)
            this.decrementTimelineRefCount(o) === 0 &&
              this.destroyTimelineInstance(o);
        let r = this.interactions.get(e);
        r && this.recomputeFlipEaseForOwnSources(r),
          this.resolversHeld.delete(e) &&
            (this.releaseTargetResolvers(e), this.releasedByTeardown.add(e)),
          this.triggeredElements.delete(e);
        for (let o of this.interactions.get(e)?.triggers ?? [])
          this.lastRoutedTimelineIds.delete(o),
            this.lastActivatedRoles.delete(o);
      }
    },
    bt = yr;
  ct(bt, "instance");
});
var Ai = O((Tr) => {
  "use strict";
  Object.defineProperty(Tr, "__esModule", { value: !0 });
  function Bf(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Bf(Tr, {
    EASING_NAMES: function () {
      return Gf.EASING_NAMES;
    },
    IX3: function () {
      return jf.IX3;
    },
    convertEaseConfigToGSAP: function () {
      return Oi.convertEaseConfigToGSAP;
    },
    convertEaseConfigToLinear: function () {
      return Oi.convertEaseConfigToLinear;
    },
  });
  var jf = wi(),
    Gf = re(),
    Oi = Cn();
});
var Ii = O((vr) => {
  "use strict";
  Object.defineProperty(vr, "__esModule", { value: !0 });
  function Uf(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Uf(vr, {
    BETA_FEATURES: function () {
      return Xe;
    },
    adminRequired: function () {
      return x;
    },
    betaFeaturesTestingLib: function () {
      return Hf;
    },
    getBetaFeatureDefinition: function () {
      return $f;
    },
    isBetaFeatureFlag: function () {
      return qf;
    },
  });
  var x = [],
    _i = [],
    Xe = {
      figma: { shortcut: x, scope: ["user"] },
      rssUrl: { shortcut: ["* r s s u r l"], scope: ["user"] },
      disableBlockers: { shortcut: ["* z o o m"], scope: ["user"] },
      peek: { shortcut: _i, scope: ["user"] },
      ecShipStation: { shortcut: x, scope: ["user"] },
      betaception: { shortcut: _i, scope: ["user"] },
      fileUpload: { shortcut: x, scope: ["user"] },
      customClassInRichText: { shortcut: ["* c c c"], scope: ["user"] },
      allowCustomSiteHeader: { shortcut: x, scope: ["site"] },
      showFastlyAsEdgeIPs: { shortcut: x, scope: ["site"] },
      useNewBillingSystem: { shortcut: x, scope: ["user"] },
      useUserTaxCollection: { shortcut: x, scope: ["user"] },
      useTeamTaxCollection: { shortcut: x, scope: ["workspace"] },
      auditCorruptedCheckout: { shortcut: ["* a e c o m"], scope: ["user"] },
      auditLazyImage: { shortcut: ["* a l a z y"], scope: ["user"] },
      lab: { shortcut: ["* l a b"], scope: ["user"] },
      logicFlowsV2: { shortcut: x, scope: ["user"] },
      logicDev: { shortcut: x, scope: ["user"] },
      logicEventTriggers: { shortcut: x, scope: ["site"] },
      disableWorkspaceAnnotationEmailNotifications: {
        shortcut: x,
        scope: ["workspace"],
      },
      hasEnterpriseSite: { shortcut: x, scope: ["workspace"] },
      isEnterprisePartner: { shortcut: x, scope: ["workspace"] },
      isEnterprise: { shortcut: x, scope: ["workspace"] },
      isEnterprisePro: { shortcut: x, scope: ["workspace"] },
      isEnterpriseLite: { shortcut: x, scope: ["workspace"] },
      isEnterpriseSite: { shortcut: x, scope: ["site"] },
      disableWorkspaceReviewEmailNotifications: {
        shortcut: x,
        scope: ["workspace"],
      },
      enableUnlimitedWorkspaceLibraries: { shortcut: x, scope: ["workspace"] },
      isEnterpriseLiteSite: { shortcut: x, scope: ["site"] },
      enterpriseCustomSslCert: { shortcut: x, scope: ["site"] },
      testSiteBeta: { shortcut: ["* t s"], scope: ["site"] },
      testWorkspaceBeta: { shortcut: x, scope: ["workspace"] },
      testUserAndWorkspaceBeta: { shortcut: x, scope: ["user", "workspace"] },
      dl: { shortcut: x, scope: ["user", "workspace"], open: !0 },
      rolesNWorkspaces: { shortcut: x, scope: ["user"] },
      reactQueryDevtools: { shortcut: x, scope: ["user"] },
      auditInputLabels: { shortcut: ["* l a b e l"], scope: ["user"] },
      auditFocusStyles: { shortcut: ["* f o c u s"], scope: ["user"] },
      dns01CertValidation: { shortcut: x, scope: ["site"] },
      enableReactDashboard: { shortcut: x, scope: ["user"] },
      focusWithin: { shortcut: ["* w i t h i n"], scope: ["user"] },
      trialSubscription: { shortcut: x, scope: ["site"] },
      pluginComponents: { shortcut: x, scope: ["site"] },
      thirdPartyLibrariesAuthoring: { shortcut: x, scope: ["site"] },
      localization: { shortcut: x, scope: ["site"] },
      localizationCanPublishLocales: { shortcut: x, scope: ["site"] },
      jank: { shortcut: ["* j a n k"], scope: ["user"] },
      aiHelpFollowUps: { shortcut: x, scope: ["workspace"] },
      enterpriseSiteActivityLogBeta: { shortcut: x, scope: ["workspace"] },
      marketplacePaymentsCreator: { shortcut: x, scope: ["workspace"] },
      disableBS: { shortcut: ["* d b s"], scope: ["user"] },
      optimize: { shortcut: x, scope: ["site"] },
      optimizeStandalone: { shortcut: x, scope: ["workspace"] },
      analyze: { shortcut: x, scope: ["site"] },
      testUserBeta: { shortcut: x, scope: ["user"] },
      testUserBeta2: { shortcut: x, scope: ["user"] },
      testOAuthAppBeta: { shortcut: x, scope: ["oauthApplication"] },
    },
    $f = (n) => Xe[n];
  function qf(n) {
    return n in Xe;
  }
  var Hf = {
    addBetaFlag: function (e, t) {
      Xe[e] = t;
    },
    removeBetaFlag: function (e) {
      delete Xe[e];
    },
  };
});
var Ri = O((br) => {
  "use strict";
  Object.defineProperty(br, "__esModule", { value: !0 });
  function zf(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  zf(br, {
    createConstantsStore: function () {
      return Wf;
    },
    selectAppName: function () {
      return Kf;
    },
    selectReadOnly: function () {
      return Yf;
    },
  });
  var Wf = (n) => {
      function e() {
        return n;
      }
      return { initialState: n, reducer: e };
    },
    Kf = (n) => n.ConstantsStore.appName,
    Yf = (n) => n.ConstantsStore.readOnly;
});
var Mi = O((Er) => {
  "use strict";
  Object.defineProperty(Er, "__esModule", { value: !0 });
  Object.defineProperty(Er, "WebflowEnvironments", {
    enumerable: !0,
    get: function () {
      return Xf;
    },
  });
  var Xf = Object.freeze({
    DESIGNER: "designer",
    SSR: "ssr",
    EXPORT: "export",
    LLM: "llm",
  });
});
var Pi = O((Ci) => {
  "use strict";
  Object.defineProperty(Ci, "__esModule", { value: !0 });
});
var xi = O((Sr) => {
  "use strict";
  Object.defineProperty(Sr, "__esModule", { value: !0 });
  Object.defineProperty(Sr, "TARGET_AI_SITE_GEN_LIBRARY_SLUG", {
    enumerable: !0,
    get: function () {
      return Qf;
    },
  });
  var Qf = "ai-gen-82921b10-4b39-48f0-b346-808cf4903d29";
});
var Di = O((wr) => {
  "use strict";
  Object.defineProperty(wr, "__esModule", { value: !0 });
  function Zf(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Zf(wr, {
    instPathKey: function () {
      return ki;
    },
    instPathSetKey: function () {
      return ed;
    },
    parseInstPathKey: function () {
      return Ni;
    },
    parseInstPathSetKey: function () {
      return td;
    },
    readInstPath: function () {
      return Li;
    },
    readInstPathsFromTriggers: function () {
      return Jf;
    },
  });
  function Li(n) {
    if (!Array.isArray(n)) return null;
    let e = Array.isArray(n[0]) ? n[0] : n;
    if (!Array.isArray(e)) return null;
    let [t, r] = e;
    return typeof t == "string" && t !== "" && typeof r == "string" && r !== ""
      ? [t, r]
      : null;
  }
  function Jf(n, e, t) {
    let r = [];
    for (let o of n ?? []) {
      if (o[0] !== e) continue;
      let s = o[2];
      if (!Array.isArray(s) || s[0] !== t) continue;
      let i = Li(s[1]);
      i && r.push(i);
    }
    return r;
  }
  function ki(n, e) {
    return `${n} ${e}`;
  }
  function Ni(n) {
    let e = n.split(" ");
    return e.length === 2 && e[0] && e[1] ? [e[0], e[1]] : null;
  }
  var Fi = "|";
  function ed(n) {
    return n.map(([e, t]) => ki(e, t)).join(Fi);
  }
  function td(n) {
    if (n === "") return [];
    let e = [];
    for (let t of n.split(Fi)) {
      let r = Ni(t);
      if (!r) return null;
      e.push(r);
    }
    return e;
  }
});
var Vi = O((Or) => {
  "use strict";
  Object.defineProperty(Or, "__esModule", { value: !0 });
  function nd(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  nd(Or, {
    POPOVER_ANIMATED_ATTRIBUTE: function () {
      return ld;
    },
    POPOVER_ANIMATION_CLOSE_COMMAND: function () {
      return pd;
    },
    POPOVER_ANIMATION_OPEN_COMMAND: function () {
      return dd;
    },
    POPOVER_BACKDROP_ANIMATED_ATTRIBUTE: function () {
      return sd;
    },
    POPOVER_BACKDROP_ANIMATION_PROPERTY: function () {
      return od;
    },
    POPOVER_BACKDROP_KEYFRAMES_PREFIX: function () {
      return id;
    },
    POPOVER_CLASS: function () {
      return rd;
    },
    POPOVER_COMMAND_EVENT: function () {
      return fd;
    },
    POPOVER_MASK_CLASS: function () {
      return ad;
    },
    POPOVER_MASK_FOR_ATTRIBUTE: function () {
      return cd;
    },
    POPOVER_MODE_ATTRIBUTE: function () {
      return ud;
    },
  });
  var rd = "w-popover",
    od = "--w-backdrop-animation",
    sd = "data-w-popover-backdrop-animated",
    id = "w-bd-",
    ad = "w-popover-mask",
    cd = "data-w-popover-mask-for",
    ld = "data-w-popover-animated",
    ud = "data-w-popover-mode",
    fd = "webflow:popover-command",
    dd = "animation-open",
    pd = "animation-close";
});
var Bi = O((Ar) => {
  "use strict";
  Object.defineProperty(Ar, "__esModule", { value: !0 });
  function hd(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  hd(Ar, {
    MODAL_ANIMATED_ATTRIBUTE: function () {
      return Td;
    },
    MODAL_ANIMATION_CLOSE_COMMAND: function () {
      return Ed;
    },
    MODAL_ANIMATION_OPEN_COMMAND: function () {
      return bd;
    },
    MODAL_CLASS: function () {
      return gd;
    },
    MODAL_COMMAND_EVENT: function () {
      return vd;
    },
    MODAL_LOCK_SCROLL_ATTRIBUTE: function () {
      return yd;
    },
    MODAL_TRIGGER_CLASS: function () {
      return md;
    },
  });
  var gd = "w-modal",
    md = "w-modal-trigger",
    yd = "data-w-modal-lock-scroll",
    Td = "data-w-modal-animated",
    vd = "webflow:modal-command",
    bd = "animation-open",
    Ed = "animation-close";
});
var ji = O((_r) => {
  "use strict";
  Object.defineProperty(_r, "__esModule", { value: !0 });
  Object.defineProperty(_r, "LOTTIE_IX_CONTROLLED_ATTRIBUTE", {
    enumerable: !0,
    get: function () {
      return Sd;
    },
  });
  var Sd = "data-wf-ix-controlled";
});
var xe = O((ee) => {
  "use strict";
  Object.defineProperty(ee, "__esModule", { value: !0 });
  le(Ii(), ee);
  le(Ri(), ee);
  le(Mi(), ee);
  le(Pi(), ee);
  le(xi(), ee);
  le(Di(), ee);
  le(Vi(), ee);
  le(Bi(), ee);
  le(ji(), ee);
  function le(n, e) {
    return (
      Object.keys(n).forEach(function (t) {
        t !== "default" &&
          !Object.prototype.hasOwnProperty.call(e, t) &&
          Object.defineProperty(e, t, {
            enumerable: !0,
            get: function () {
              return n[t];
            },
          });
      }),
      n
    );
  }
});
var St = O((Cr) => {
  "use strict";
  Object.defineProperty(Cr, "__esModule", { value: !0 });
  function wd(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  wd(Cr, {
    COMPONENT_INSTANCE_TRIGGER_KEYS: function () {
      return $i;
    },
    COMPONENT_TIMELINE_ROLES: function () {
      return Wd;
    },
    DEFAULT_DURATION_TRIGGER_MODE: function () {
      return Cd;
    },
    DEFAULT_DURATION_TRIGGER_SECONDS: function () {
      return Pd;
    },
    DEFAULT_MOUSE_FOLLOW_ANCHOR: function () {
      return Id;
    },
    DEFAULT_MOUSE_MOVE_INTERVAL_DISTANCE: function () {
      return Rd;
    },
    DURATION_TRIGGER_MODES: function () {
      return Md;
    },
    DURATION_TRIGGER_SECONDS_RANGE: function () {
      return Mr;
    },
    HOVER_TIMELINE_ROLES: function () {
      return Yd;
    },
    INST_PATH_TARGET_KEYS: function () {
      return Ui;
    },
    IX3_MODAL_STATE_EVENT: function () {
      return kd;
    },
    IX3_POPOVER_STATE_EVENT: function () {
      return Ld;
    },
    IX3_WF_EXTENSION_KEYS: function () {
      return Ir;
    },
    MODAL_ANIMATED_ATTRIBUTE: function () {
      return Gi.MODAL_ANIMATED_ATTRIBUTE;
    },
    MODAL_TIMELINE_ROLES: function () {
      return Kd;
    },
    MOUSE_MOVE_CHANNELS: function () {
      return Hd;
    },
    MOUSE_MOVE_TIMELINE_ROLES: function () {
      return Dd;
    },
    POPOVER_ANIMATED_ATTRIBUTE: function () {
      return Gi.POPOVER_ANIMATED_ATTRIBUTE;
    },
    POPOVER_TIMELINE_ROLES: function () {
      return Hi;
    },
    TIMELINE_ROLE_NAMES: function () {
      return j;
    },
    TargetScope: function () {
      return Rr;
    },
    VELOCITY_CAPABLE_PROPS: function () {
      return qi;
    },
    canUseVelocityInfluenceProperty: function () {
      return Bd;
    },
    getEffectiveFollowMode: function () {
      return Ad;
    },
    getMouseFollowConfig: function () {
      return Od;
    },
    getMouseMoveTimelineContext: function () {
      return Et;
    },
    getOppositeMouseFollowAxis: function () {
      return Ud;
    },
    getSingleAxisMouseFollowMode: function () {
      return _d;
    },
    isComponentInstanceTriggerKey: function () {
      return Fd;
    },
    isInstPathTargetKey: function () {
      return Nd;
    },
    isMouseMoveIntervalRole: function () {
      return jd;
    },
    isVelocityInfluenceEnabled: function () {
      return Vd;
    },
    minimumDurationSeconds: function () {
      return xd;
    },
    mouseFollowAxisToRole: function () {
      return $d;
    },
    mouseFollowRoleToAxis: function () {
      return Gd;
    },
    mouseFollowRoleToSiblingRole: function () {
      return qd;
    },
    narrowMouseMoveIntervalPayload: function () {
      return zd;
    },
  });
  var Gi = xe(),
    Ir;
  (function (n) {
    (n.CLASS = "wf:class"),
      (n.BODY = "wf:body"),
      (n.ID = "wf:id"),
      (n.TRIGGER_ONLY = "wf:trigger-only"),
      (n.TRIGGER_ONLY_PARENT = "wf:trigger-only-parent"),
      (n.SELECTOR = "wf:selector"),
      (n.ATTRIBUTE = "wf:attribute"),
      (n.INST = "wf:inst"),
      (n.ANY_ELEMENT = "wf:any-element"),
      (n.VIEWPORT = "wf:viewport"),
      (n.POPOVER_ELEMENT = "wf:popover-element"),
      (n.POPOVER_BACKDROP = "wf:popover-backdrop"),
      (n.MODAL_ELEMENT = "wf:modal-element"),
      (n.MODAL_BACKDROP = "wf:modal-backdrop"),
      (n.STYLE = "wf:style"),
      (n.TRANSFORM = "wf:transform"),
      (n.CUSTOM_PROPERTY = "wf:custom-property"),
      (n.LOTTIE = "wf:lottie"),
      (n.SPLINE = "wf:spline"),
      (n.VARIABLE = "wf:variable"),
      (n.RIVE = "wf:rive"),
      (n.ANIMATE_RIVE = "wf:animate-rive"),
      (n.MOUSE_FOLLOW = "wf:mouse-follow"),
      (n.CLICK = "wf:click"),
      (n.HOVER = "wf:hover"),
      (n.LOAD = "wf:load"),
      (n.FOCUS = "wf:focus"),
      (n.BLUR = "wf:blur"),
      (n.SCROLL = "wf:scroll"),
      (n.SCROLL_SCRUB = "wf:scroll-scrub"),
      (n.SCROLL_ACTIONS = "wf:scroll-actions"),
      (n.SCROLL_DIRECTION = "wf:scroll-direction"),
      (n.CUSTOM = "wf:custom"),
      (n.CHANGE = "wf:change"),
      (n.MOUSE_MOVE = "wf:mouse-move"),
      (n.NAVBAR = "wf:navbar"),
      (n.DROPDOWN = "wf:dropdown"),
      (n.POPOVER = "wf:popover"),
      (n.MODAL = "wf:modal"),
      (n.EXIT_INTENT = "wf:exit-intent"),
      (n.DURATION = "wf:duration"),
      (n.PREFERS_REDUCED_MOTION = "wf:prefersReducedMotion"),
      (n.WEBFLOW_BREAKPOINTS = "wf:webflowBreakpoints"),
      (n.CUSTOM_MEDIA_QUERY = "wf:customMediaQuery"),
      (n.COLOR_SCHEME = "wf:colorScheme"),
      (n.ELEMENT_DATA_ATTRIBUTE = "wf:elementDataAttribute"),
      (n.CURRENT_TIME = "wf:currentTime"),
      (n.ELEMENT_STATE = "wf:elementState");
  })(Ir || (Ir = {}));
  var Rr;
  (function (n) {
    (n.ALL = "all"),
      (n.PARENT = "parent"),
      (n.CHILDREN = "children"),
      (n.SIBLINGS = "siblings"),
      (n.NEXT = "next"),
      (n.PREVIOUS = "previous"),
      (n.FIRST_ANCESTOR = "first-ancestor"),
      (n.FIRST_DESCENDANT = "first-descendant"),
      (n.DESCENDANTS = "descendants"),
      (n.ANCESTORS = "ancestors");
  })(Rr || (Rr = {}));
  function Od(n) {
    let e = n?.properties?.["wf:mouse-follow"];
    if (!(typeof e != "object" || e === null || Array.isArray(e))) return e;
  }
  function Ad(n) {
    return n?.followMode ?? "full";
  }
  function _d(n) {
    return n === "x" ? "x-only" : "y-only";
  }
  var Id = "50% 50%",
    Rd = 100,
    Md = ["idle", "timeOnSite"],
    Cd = "timeOnSite",
    Pd = 5,
    Mr = { min: 0, max: 3600 },
    xd = (n) => (n === "idle" ? Math.max(1, Mr.min) : Mr.min),
    Ld = "webflow:popover-state",
    kd = "webflow:modal-state",
    Ui = [
      "wf:inst",
      "wf:popover-element",
      "wf:popover-backdrop",
      "wf:modal-element",
      "wf:modal-backdrop",
    ];
  function Nd(n) {
    return Ui.includes(n);
  }
  var $i = ["wf:popover", "wf:modal"];
  function Fd(n) {
    return $i.includes(n);
  }
  var j = {
    MOUSE_X: "mouseX",
    MOUSE_Y: "mouseY",
    INTERVAL: "interval",
    OPEN: "open",
    CLOSE: "close",
    MOUSE_ENTER: "mouseEnter",
    MOUSE_LEAVE: "mouseLeave",
  };
  function Et(n) {
    return n === j.MOUSE_X
      ? { kind: "mouse-x", role: n, axis: "x", siblingRole: j.MOUSE_Y }
      : n === j.MOUSE_Y
      ? { kind: "mouse-y", role: n, axis: "y", siblingRole: j.MOUSE_X }
      : n === j.INTERVAL
      ? { kind: "interval", role: n }
      : { kind: "other", role: n ?? void 0 };
  }
  var Dd = {
      MOUSE_X: { role: j.MOUSE_X, label: "Mouse X", usePercentCanvas: !0 },
      MOUSE_Y: { role: j.MOUSE_Y, label: "Mouse Y", usePercentCanvas: !0 },
      INTERVAL: { role: j.INTERVAL, label: "Interval" },
    },
    qi = new Set([
      "x",
      "y",
      "scale",
      "scaleX",
      "scaleY",
      "rotation",
      "skewX",
      "skewY",
      "opacity",
    ]);
  function Vd(n) {
    return (
      n?.pluginConfig?.type === "mouseMove" &&
      !!n.pluginConfig.velocityInfluence
    );
  }
  function Bd(n) {
    return qi.has(n);
  }
  function jd(n) {
    return Et(n).kind === "interval";
  }
  function Gd(n) {
    let e = Et(n);
    return e.kind === "mouse-x" || e.kind === "mouse-y" ? e.axis : null;
  }
  function Ud(n) {
    return n === "x" ? "y" : "x";
  }
  function $d(n) {
    return n === "x" ? j.MOUSE_X : j.MOUSE_Y;
  }
  function qd(n) {
    let e = Et(n);
    return e.kind === "mouse-x" || e.kind === "mouse-y" ? e.siblingRole : null;
  }
  var Hd = { POSITION: "wf:mouse-move:position", LEAVE: "wf:mouse-move:leave" };
  function zd(n) {
    if (typeof n != "object" || n === null) return {};
    let e = n,
      t = {},
      r = e.cursorPos;
    return (
      typeof r == "object" &&
        r !== null &&
        typeof r.x == "number" &&
        typeof r.y == "number" &&
        (t.cursorPos = { x: r.x, y: r.y }),
      typeof e.velocityFactor == "number" &&
        (t.velocityFactor = e.velocityFactor),
      typeof e.dirX == "number" && (t.dirX = e.dirX),
      typeof e.dirY == "number" && (t.dirY = e.dirY),
      t
    );
  }
  var Wd = {
      OPEN: {
        role: j.OPEN,
        label: "Open",
        allowedControls: ["play", "restart"],
        defaultControl: "play",
      },
      CLOSE: {
        role: j.CLOSE,
        label: "Close",
        allowedControls: ["play", "restart", "reverse", "reverseFlipEase"],
        allowedControlsWhenReusing: ["reverse", "reverseFlipEase"],
        defaultControl: "play",
        defaultControlWhenReusing: "reverseFlipEase",
        autoReusesRole: j.OPEN,
      },
    },
    Hi = {
      OPEN: {
        role: j.OPEN,
        label: "Open actions",
        allowedControls: ["restart"],
        defaultControl: "restart",
      },
      CLOSE: {
        role: j.CLOSE,
        label: "Close actions",
        allowedControls: ["restart"],
        defaultControl: "restart",
      },
    },
    Kd = Hi,
    Yd = {
      MOUSE_ENTER: {
        role: j.MOUSE_ENTER,
        label: "Hover in actions",
        allowedControls: ["play", "restart"],
        defaultControl: "play",
      },
      MOUSE_LEAVE: {
        role: j.MOUSE_LEAVE,
        label: "Hover out actions",
        allowedControls: ["play", "restart", "reverse", "reverseFlipEase"],
        defaultControl: "play",
      },
    };
});
var Xi = O((Lr) => {
  "use strict";
  Object.defineProperty(Lr, "__esModule", { value: !0 });
  function Xd(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Xd(Lr, {
    createLoadedMouseFollowActionNormalizer: function () {
      return op;
    },
    forTestSuite: function () {
      return sp;
    },
    getGroupedMouseFollowConfig: function () {
      return xr;
    },
    getUnpairedMouseFollowAction: function () {
      return Jd;
    },
    getUnpairedMouseFollowConfig: function () {
      return zi;
    },
    remapMouseFollowActionGroupsInTimelines: function () {
      return rp;
    },
    setGroupedMouseFollowActionConfig: function () {
      return Zd;
    },
    setMouseFollowActionConfig: function () {
      return Wi;
    },
    stripMouseFollowActionInstanceIds: function () {
      return ep;
    },
    stripMouseFollowConfigInstanceIds: function () {
      return Pr;
    },
  });
  var wt = St();
  function Pr(n) {
    let { groupId: e, syncedActionId: t, ...r } = n;
    return r;
  }
  function Qd(n, e) {
    return { ...Pr(n), groupId: e };
  }
  function xr(n, e, t) {
    let r = Qd(n, e);
    return (
      t?.axis !== void 0 && (r.axis = t.axis),
      t?.followMode !== void 0 && (r.followMode = t.followMode),
      r
    );
  }
  function zi(n, e = n.axis) {
    let { syncedActionId: t, ...r } = n,
      o =
        r.followMode === "full" && e
          ? (0, wt.getSingleAxisMouseFollowMode)(e)
          : r.followMode;
    return { ...r, ...(o !== void 0 ? { followMode: o } : {}) };
  }
  function Ot(n, e) {
    let t = (0, wt.getMouseFollowConfig)(n);
    if (!t) return n;
    let r = e(t);
    return r === t
      ? n
      : {
          ...n,
          properties: {
            ...n.properties,
            [wt.IX3_WF_EXTENSION_KEYS.MOUSE_FOLLOW]: r,
          },
        };
  }
  function Wi(n, e) {
    return {
      ...n,
      properties: {
        ...n.properties,
        [wt.IX3_WF_EXTENSION_KEYS.MOUSE_FOLLOW]: e,
      },
    };
  }
  function Zd(n, e, t, r) {
    return Wi(n, xr(e, t, r));
  }
  function Jd(n, e) {
    return Ot(n, (t) => zi(t, e));
  }
  function ep(n) {
    return Ot(n, Pr);
  }
  function tp(n, e, t) {
    return t[e] ? [n, e].sort().join(":") : `single:${n}`;
  }
  function np(n, e, t) {
    return (
      e.groupId ??
      (e.syncedActionId ? tp(n, e.syncedActionId, t) : `single:${n}`)
    );
  }
  function Ki(n, e) {
    let t = {};
    return (r, o = r.id) =>
      Ot(r, (s) => {
        let i = np(o, s, e),
          a = t[i] ?? n(i);
        return (t[i] = a), xr(s, a);
      });
  }
  function Yi(n, e, t) {
    let r = t ?? Object.fromEntries(n.map((s) => [s.id, s.id])),
      o = Ki(() => e(), r);
    return (s, i) => o(s, i ?? s.id);
  }
  function rp(
    n,
    { generateGroupId: e, actionIdMap: t, mapAction: r = (o) => o }
  ) {
    let o = Yi(
      n.flatMap((s) => s.actions ?? []),
      e,
      t
    );
    return n.map((s) => {
      let i = !1,
        a = s.actions?.map((c) => {
          let l = c.id,
            u = r(c),
            d = o(u, l);
          return (i = i || d !== c), d;
        });
      return i && a ? { ...s, actions: a } : s;
    });
  }
  function op(n) {
    let e = Object.fromEntries(n.map((r) => [r.id, r.id])),
      t = Ki((r) => r, e);
    return (r, o) => {
      let s = t(r);
      return o ? Ot(s, (i) => (i.axis ? i : { ...i, axis: o })) : s;
    };
  }
  var sp = { createMouseFollowActionGroupRemapper: Yi };
});
var Zi = O((kr) => {
  "use strict";
  Object.defineProperty(kr, "__esModule", { value: !0 });
  function ip(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  ip(kr, {
    TRANSIENT_IX3_CLONE_ATTR: function () {
      return Qi;
    },
    isTransientIX3Clone: function () {
      return ap;
    },
  });
  var Qi = "data-ix3-clone",
    ap = (n) => !!n.closest?.(`[${Qi}]`);
});
var ta = O((Fr) => {
  "use strict";
  Object.defineProperty(Fr, "__esModule", { value: !0 });
  function cp(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  cp(Fr, {
    mapInstTargetPageIds: function () {
      return Le;
    },
    mapIx3RowPageIds: function () {
      return dp;
    },
  });
  var Ji = St(),
    lp = (n) => {
      if (n === null || typeof n != "object") return !1;
      let e = Object.getPrototypeOf(n);
      return e === Object.prototype || e === null;
    };
  function Nr(n, e) {
    if (!Array.isArray(n) || typeof n[0] != "string") return n;
    let t = e(n[0]);
    return t && t !== n[0] ? [t, ...n.slice(1)] : n;
  }
  function up(n, e) {
    let t = !1,
      r = n.map((o) => {
        let s = Nr(o, e);
        return (t ||= s !== o), s;
      });
    return t ? r : n;
  }
  function ea(n, e) {
    if (!Array.isArray(n)) return n;
    if (Array.isArray(n[0])) {
      let t = Nr(n[0], e);
      return t === n[0] ? n : [t, ...n.slice(1)];
    }
    return Nr(n, e);
  }
  function Le(n, e) {
    if (Array.isArray(n)) {
      if (
        typeof n[0] == "string" &&
        (0, Ji.isInstPathTargetKey)(n[0]) &&
        n.length >= 2
      ) {
        let o = ea(n[1], e),
          s = n.slice(2),
          i = Le(s, e);
        return o !== n[1] || i !== s ? [n[0], o, ...i] : n;
      }
      let t = !1,
        r = n.map((o) => {
          let s = Le(o, e);
          return (t ||= s !== o), s;
        });
      return t ? r : n;
    }
    if (lp(n)) {
      if (
        typeof n.extensionKey == "string" &&
        (0, Ji.isInstPathTargetKey)(n.extensionKey) &&
        "value" in n
      ) {
        let o = n,
          s = ea(o.value, e),
          i = Le(o.filterContext, e);
        if (s === o.value && i === o.filterContext) return n;
        let a = { ...o, value: s };
        return "filterContext" in o && (a.filterContext = i), a;
      }
      let t = !1,
        r = Object.entries(n).map(([o, s]) => {
          let i =
            o === "assignedInstances" && Array.isArray(s) ? up(s, e) : Le(s, e);
          return (t ||= i !== s), [o, i];
        });
      return t ? Object.fromEntries(r) : n;
    }
    return n;
  }
  function fp(n, e) {
    return n
      .split("|")
      .map((t) => {
        let r = t.split(" "),
          o = r.length === 2 && r[0] ? e(r[0]) : null;
        return o ? `${o} ${r[1]}` : t;
      })
      .join("|");
  }
  function dp(n, e, { toId: t = (o) => o, unmappedScope: r = "keep" } = {}) {
    let o = { ...Le(n, e) };
    if (n.pageId != null) {
      let a = e(String(n.pageId));
      a && (o.pageId = t(a));
    }
    let s = n.componentSeed;
    typeof s?.setKey == "string" &&
      (o.componentSeed = { ...s, setKey: fp(s.setKey, e) });
    let i = n.scope;
    return (
      i?.type === "pages" &&
        Array.isArray(i.value) &&
        (o.scope = {
          ...i,
          value: i.value.flatMap((a) => {
            let c = a == null ? void 0 : e(String(a));
            return c ? [t(c)] : r === "keep" ? [a] : [];
          }),
        }),
      o
    );
  }
});
var te = O((ve) => {
  "use strict";
  Object.defineProperty(ve, "__esModule", { value: !0 });
  Object.defineProperty(ve, "CORE_PLUGIN_INFO", {
    enumerable: !0,
    get: function () {
      return pp;
    },
  });
  At(St(), ve);
  At(Xi(), ve);
  At(Zi(), ve);
  At(ta(), ve);
  function At(n, e) {
    return (
      Object.keys(n).forEach(function (t) {
        t !== "default" &&
          !Object.prototype.hasOwnProperty.call(e, t) &&
          Object.defineProperty(e, t, {
            enumerable: !0,
            get: function () {
              return n[t];
            },
          });
      }),
      n
    );
  }
  var pp = { namespace: "wf", pluginId: "core", version: "1.0.0" };
});
var Qe = O((Vr) => {
  "use strict";
  Object.defineProperty(Vr, "__esModule", { value: !0 });
  function hp(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  hp(Vr, {
    getScrollY: function () {
      return yp;
    },
    initScrollCache: function () {
      return mp;
    },
    noop: function () {
      return gp;
    },
  });
  var gp = () => {},
    Dr = 0,
    _t = 0,
    ke = null;
  function mp() {
    (_t += 1),
      ke ||
        ((ke = () => {
          Dr = window.scrollY;
        }),
        (Dr = window.scrollY),
        window.addEventListener("scroll", ke, { passive: !0 }));
    let n = !1;
    return () => {
      n ||
        ((n = !0),
        (_t = Math.max(0, _t - 1)),
        _t === 0 &&
          ke &&
          (window.removeEventListener("scroll", ke), (ke = null)));
    };
  }
  function yp() {
    return Dr;
  }
});
var na = O((Br) => {
  "use strict";
  Object.defineProperty(Br, "__esModule", { value: !0 });
  function Tp(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Tp(Br, {
    getFirst: function () {
      return vp;
    },
    getSecond: function () {
      return bp;
    },
    pair: function () {
      return Ep;
    },
  });
  var vp = (n) => n[0],
    bp = (n) => n[1],
    Ep = (n, e) => [n, e];
});
var It = O((jr) => {
  "use strict";
  Object.defineProperty(jr, "__esModule", { value: !0 });
  function Sp(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Sp(jr, {
    TRANSIENT_IX3_CLONE_ATTR: function () {
      return ra.TRANSIENT_IX3_CLONE_ATTR;
    },
    isTransientIX3Clone: function () {
      return ra.isTransientIX3Clone;
    },
  });
  var ra = te();
});
var Ur = O((Gr) => {
  "use strict";
  Object.defineProperty(Gr, "__esModule", { value: !0 });
  function wp(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  wp(Gr, {
    elementTargetSelector: function () {
      return Mp;
    },
    safeClosest: function () {
      return Ip;
    },
    safeGetElementById: function () {
      return Op;
    },
    safeMatches: function () {
      return Rp;
    },
    safeQuerySelector: function () {
      return _p;
    },
    safeQuerySelectorAll: function () {
      return Ap;
    },
  });
  var Rt = It(),
    Op = (n) => {
      try {
        let e = document.getElementById(n);
        return e && !(0, Rt.isTransientIX3Clone)(e) ? e : null;
      } catch {
        return null;
      }
    },
    Ap = (n, e) => {
      try {
        let t = e.querySelectorAll(n);
        if (t.length === 0) return [];
        let r = [];
        for (let o of t) (0, Rt.isTransientIX3Clone)(o) || r.push(o);
        return r;
      } catch {
        return null;
      }
    },
    _p = (n, e) => {
      try {
        let t = e.querySelector(n);
        if (!t) return null;
        if (!(0, Rt.isTransientIX3Clone)(t)) return t;
        let r = e.querySelectorAll(n);
        for (let o of r) if (!(0, Rt.isTransientIX3Clone)(o)) return o;
        return null;
      } catch {
        return null;
      }
    },
    Ip = (n, e) => {
      try {
        return n.closest(e);
      } catch {
        return null;
      }
    },
    Rp = (n, e) => {
      try {
        return n.matches(e);
      } catch {
        return null;
      }
    },
    Mp = (n) => `[data-wf-target*="${CSS.escape(`[${JSON.stringify(n)}`)}"]`;
});
var oa = O(($r) => {
  "use strict";
  Object.defineProperty($r, "__esModule", { value: !0 });
  Object.defineProperty($r, "applyScope", {
    enumerable: !0,
    get: function () {
      return Pp;
    },
  });
  var ue = te(),
    Mt = Ur(),
    Cp = It(),
    se = (n) => n.filter((e) => !(0, Cp.isTransientIX3Clone)(e)),
    Pp = (n, e) => {
      let t = se(n);
      if (!e) return t;
      if (Array.isArray(e)) {
        let [r, o] = e,
          s = [];
        switch (r) {
          case ue.TargetScope.FIRST_ANCESTOR:
            for (let i of t) {
              let a = o ? (0, Mt.safeClosest)(i, o) : null;
              a && s.push(a);
            }
            return se(s);
          case ue.TargetScope.FIRST_DESCENDANT:
            for (let i of t) {
              let a = o ? (0, Mt.safeQuerySelector)(o, i) : i.firstElementChild;
              a && s.push(a);
            }
            return se(s);
          case ue.TargetScope.DESCENDANTS:
            for (let i of t)
              s.push(...((0, Mt.safeQuerySelectorAll)(o, i) || []));
            return se(s);
          case ue.TargetScope.ANCESTORS:
            for (let i of t) {
              let a = i.parentElement;
              for (; a; )
                (!o || (0, Mt.safeMatches)(a, o)) && s.push(a),
                  (a = a.parentElement);
            }
            return se(s);
        }
      }
      switch (e) {
        case ue.TargetScope.CHILDREN:
          return se(t.flatMap((r) => [...r.children]));
        case ue.TargetScope.PARENT:
          return se(t.map((r) => r.parentElement).filter(Boolean));
        case ue.TargetScope.SIBLINGS:
          return se(
            t.flatMap((r) =>
              r.parentElement
                ? [...r.parentElement.children].filter((o) => o !== r)
                : []
            )
          );
        case ue.TargetScope.NEXT:
          return se(t.flatMap((r) => r.nextElementSibling || []));
        case ue.TargetScope.PREVIOUS:
          return se(t.flatMap((r) => r.previousElementSibling || []));
        default:
          return t;
      }
    };
});
var la = O((Kr) => {
  "use strict";
  Object.defineProperty(Kr, "__esModule", { value: !0 });
  function xp(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  xp(Kr, {
    backdropDeclarations: function () {
      return Wr;
    },
    buildBackdropTween: function () {
      return ca;
    },
    buildModalBackdropTween: function () {
      return Bp;
    },
  });
  var Ze = K(),
    qr = te(),
    pe = xe(),
    Je = null,
    Lp = 0,
    zr = new WeakMap(),
    sa = /random\(|[+\-*/]=|\/\*|[;{}]/,
    Ne = (n, e) => (typeof n == "number" ? n + e : n),
    ia = { rotation: "", rotationZ: "", rotationX: "x ", rotationY: "y " };
  function Wr(n) {
    let e = "",
      t = [[], [], []],
      r = [],
      o = [],
      s,
      i,
      a;
    for (let l in n) {
      let u = n[l];
      if (
        (typeof u != "number" && typeof u != "string") ||
        (typeof u == "string" && sa.test(u))
      )
        continue;
      let d = l[0] === "y" ? 1 : l[0] === "z" ? 2 : 0;
      if (l === "x" || l === "y" || l === "z") t[d].push(Ne(u, "px"));
      else if (l === "xPercent" || l === "yPercent") t[d].push(Ne(u, "%"));
      else if (l === "scale") r[2] = u;
      else if (l === "scaleX" || l === "scaleY") r[l === "scaleY" ? 1 : 0] = u;
      else if (l === "skewX" || l === "skewY")
        o[l === "skewY" ? 1 : 0] = Ne(u, "deg");
      else if (l === "transformPerspective") s = Ne(u, "px");
      else if (Object.prototype.hasOwnProperty.call(ia, l))
        a ??= { axis: ia[l], angle: Ne(u, "deg") };
      else if (l === "width" || l === "height") e += `${l}:${Ne(u, "px")};`;
      else {
        let f =
          l === "autoAlpha"
            ? "opacity"
            : l.replace(/[A-Z]/g, (p) => "-" + p.toLowerCase());
        if (sa.test(f)) continue;
        e += `${f}:${u};`;
      }
    }
    if (t.some((l) => l.length)) {
      let l = t.map((f) =>
          f.length > 1 ? `calc(${f.join(" + ")})` : f[0] ?? "0"
        ),
        u = t[2].length > 0,
        d = (u ? l : l.slice(0, 2)).join(" ");
      u && s ? (i = `translate3d(${l.join(", ")})`) : (e += `translate:${d};`);
    }
    r.length && (e += `scale:${r[0] ?? r[2] ?? 1} ${r[1] ?? r[2] ?? 1};`),
      a && !s && (e += `rotate:${a.axis}${a.angle};`);
    let c = [
      s && `perspective(${s})`,
      i,
      s && a && `rotate${a.axis.trim().toUpperCase()}(${a.angle})`,
      o.length && `skew(${o[0] ?? 0}, ${o[1] ?? 0})`,
    ]
      .filter(Boolean)
      .join(" ");
    return c && (e += `transform:${c};`), e;
  }
  function kp() {
    return (
      Je?.isConnected ||
        ((Je = document.createElement("style")), document.head.appendChild(Je)),
      Je.sheet
    );
  }
  function Np(n) {
    let e = Je?.sheet;
    if (e)
      for (let t = e.cssRules.length - 1; t >= 0; t--)
        e.cssRules[t].name === n && e.deleteRule(t);
  }
  function Fp(n, e, t) {
    let r = kp();
    if (!r) return !1;
    let o = `@keyframes ${n}{${e ? `from{${e}}` : ""}${t ? `to{${t}}` : ""}}`;
    try {
      r.insertRule(o, r.cssRules.length);
    } catch {
      return !1;
    }
    return !0;
  }
  var Dp = (n) => `${n} 1s linear calc(var(--${n}, 1) * -1s) both paused`;
  function aa(n, e) {
    e.length
      ? (n.style.setProperty(
          pe.POPOVER_BACKDROP_ANIMATION_PROPERTY,
          e.map(Dp).join(", ")
        ),
        n.setAttribute(pe.POPOVER_BACKDROP_ANIMATED_ATTRIBUTE, ""))
      : (n.style.removeProperty(pe.POPOVER_BACKDROP_ANIMATION_PROPERTY),
        n.removeAttribute(pe.POPOVER_BACKDROP_ANIMATED_ATTRIBUTE));
  }
  function Vp(n, e, t) {
    let r = zr.get(n);
    r || zr.set(n, (r = []));
    let o = r.indexOf(e);
    if (o !== -1) {
      if (!t || o === r.length - 1) return;
      r.splice(o, 1);
    }
    r.push(e), aa(n, r);
  }
  function Hr(n, e) {
    let t = zr.get(n),
      r = t ? t.indexOf(e) : -1;
    !t || r === -1 || (t.splice(r, 1), aa(n, t));
  }
  function ca(
    { timeline: n, tweenType: e, config: t, vars: r, targets: o, position: s },
    i = !1
  ) {
    let a =
        e === Ze.TweenType.From || e === Ze.TweenType.FromTo ? Wr(t.from) : "",
      c = e === Ze.TweenType.From ? "" : Wr(t.to);
    if (!a && !c) return;
    let l = `${pe.POPOVER_BACKDROP_KEYFRAMES_PREFIX}${++Lp}`;
    if (!Fp(l, a, c)) return;
    let u = `--${l}`,
      d = (m) => {
        for (let E of o)
          E.style.getPropertyValue(u) || E.style.setProperty(u, "0"),
            Vp(E, l, m);
      },
      f = 0,
      p = !1,
      { force3D: g, ...h } = r,
      y = {
        ...h,
        onStart() {
          (p = !1), (f = this.progress?.() ?? f), d(!0);
        },
        onUpdate() {
          let m = this.progress?.() ?? f,
            E = m !== f && p !== m < f;
          m !== f && (p = m < f), (f = m), d(E || e === Ze.TweenType.Set);
        },
      };
    e === Ze.TweenType.Set
      ? n.set(o, { ...y, [u]: 1 }, s)
      : n.fromTo(o, { [u]: 0 }, { ...y, [u]: 1 }, s);
    let w = (m) => {
        m.newState === "open" && Hr(m.currentTarget, l);
      },
      b = (m) => {
        let E = m.detail;
        (E?.state !== qr.TIMELINE_ROLE_NAMES.OPEN &&
          E?.type !== pe.MODAL_ANIMATION_OPEN_COMMAND) ||
          Hr(m.currentTarget, l);
      };
    for (let m of o)
      m.addEventListener("beforetoggle", w),
        i &&
          (m.addEventListener(qr.IX3_MODAL_STATE_EVENT, b),
          m.addEventListener(pe.MODAL_COMMAND_EVENT, b));
    return () => {
      for (let m of o)
        m.removeEventListener("beforetoggle", w),
          i &&
            (m.removeEventListener(qr.IX3_MODAL_STATE_EVENT, b),
            m.removeEventListener(pe.MODAL_COMMAND_EVENT, b)),
          Hr(m, l),
          m.style.removeProperty(u);
      Np(l);
    };
  }
  var Bp = (n) => ca(n, !0);
});
var to = O((eo) => {
  "use strict";
  Object.defineProperty(eo, "__esModule", { value: !0 });
  function jp(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  jp(eo, {
    build: function () {
      return Up;
    },
    modalFromTriggerElement: function () {
      return ya;
    },
    popoverFromTriggerElement: function () {
      return ma;
    },
    popoversByPath: function () {
      return Fe;
    },
  });
  var ie = na(),
    De = te(),
    G = xe(),
    q = Ur(),
    he = oa(),
    ua = la();
  function ma(n, e) {
    if (!n) return null;
    let t = n.closest("." + G.POPOVER_MASK_CLASS);
    if (t) {
      let a = t.getAttribute(G.POPOVER_MASK_FOR_ATTRIBUTE),
        c = a ? (0, q.safeGetElementById)(a) : null;
      return c && e(c) ? c : null;
    }
    let o = n.closest("[popovertarget]")?.getAttribute("popovertarget"),
      s = o ? (0, q.safeGetElementById)(o) : null;
    if (s && e(s)) return s;
    let i = n.closest("." + G.POPOVER_CLASS);
    for (; i instanceof HTMLElement; ) {
      if (e(i)) return i;
      i = i.parentElement?.closest("." + G.POPOVER_CLASS) ?? null;
    }
    return null;
  }
  function ya(n, e) {
    if (!n) return null;
    let r = n.closest("[commandfor]")?.getAttribute("commandfor"),
      o = r ? (0, q.safeGetElementById)(r) : null;
    if (o?.classList.contains(G.MODAL_CLASS) && e(o)) return o;
    let s = n.closest("." + G.MODAL_CLASS);
    for (; s instanceof HTMLElement; ) {
      if (e(s)) return s;
      s = s.parentElement?.closest("." + G.MODAL_CLASS) ?? null;
    }
    return null;
  }
  var fa = (n, e) =>
      (0, G.readInstPathsFromTriggers)(
        n?.triggers,
        e,
        De.IX3_WF_EXTENSION_KEYS.INST
      ),
    da = {
      triggerKey: De.IX3_WF_EXTENSION_KEYS.POPOVER,
      fromTriggerElement: ma,
    },
    pa = { triggerKey: De.IX3_WF_EXTENSION_KEYS.MODAL, fromTriggerElement: ya };
  function Gp(n) {
    let e = [];
    for (let t of n?.triggers ?? []) {
      if (
        t[2]?.[0] !== De.IX3_WF_EXTENSION_KEYS.POPOVER_BACKDROP ||
        t[1]?.assignedGroupId === null
      )
        continue;
      let r = t[1]?.conditionalLogic;
      (!(r
        ? (r.ifTrue != null && r.ifTrue.control !== "none") ||
          (r.ifFalse != null && r.ifFalse.control !== "none")
        : t[1]?.control !== "none") &&
        (r != null || typeof t[1]?.assignedGroupId == "string")) ||
        e.push(t[1]?.assignedInstances);
    }
    return e;
  }
  var et = new WeakMap(),
    Qr = new Set();
  function Zr(n) {
    let e = n.nextElementSibling;
    return e instanceof HTMLElement &&
      e.classList.contains(G.POPOVER_MASK_CLASS) &&
      e.getAttribute(G.POPOVER_MASK_FOR_ATTRIBUTE) === n.id
      ? e
      : null;
  }
  function ha(n) {
    let e = document.createElement("div");
    return (
      (e.className = G.POPOVER_MASK_CLASS),
      e.setAttribute("popover", "manual"),
      e.setAttribute(G.POPOVER_MASK_FOR_ATTRIBUTE, n.id),
      e.setAttribute("aria-hidden", "true"),
      n.after(e),
      e
    );
  }
  function Yr(n, e) {
    if (!n || !Qr.has(n)) return;
    let t = (0, q.safeQuerySelectorAll)("." + G.POPOVER_MASK_CLASS, document);
    if (t?.length)
      for (let r of t) {
        let o = r.previousElementSibling;
        if (!(o instanceof HTMLElement) || Zr(o) !== r) {
          if (r.hasAttribute(G.POPOVER_MASK_FOR_ATTRIBUTE)) {
            let s = r.getAttribute(G.POPOVER_MASK_FOR_ATTRIBUTE),
              i = s ? (0, q.safeGetElementById)(s) : null;
            i && !Zr(i) && et.get(i)?.clear(), r.remove();
          }
          continue;
        }
        e.indexOf(o) === -1 && et.get(o)?.has(n) && Ta(o, n, !1);
      }
    (!e.length || !e.some((r) => et.get(r)?.has(n))) && Qr.delete(n);
  }
  function Ta(n, e, t) {
    let r = Zr(n);
    if (!e) return r ?? (t ? ha(n) : null);
    let o = et.get(n) ?? new Set();
    return (
      et.set(n, o),
      t ? (o.add(e), Qr.add(e)) : o.delete(e),
      o.size > 0 ? r ?? ha(n) : (r?.remove(), null)
    );
  }
  function Fe(n, e) {
    let t = (0, q.safeQuerySelectorAll)(
      (0, q.elementTargetSelector)((0, ie.pair)(n, e)),
      document
    );
    return t?.length ? [...t] : [];
  }
  var Jr = (n) => JSON.stringify(n === De.TargetScope.ALL ? null : n ?? null),
    Xr = (n) => !!n?.filterBy && n?.relationship !== "none",
    ga = (n) => `trigger-parent|${Jr(n)}`;
  function Up(n) {
    let e = [],
      t = (u) => {
        let d = new Set(),
          f = [];
        for (let [p, g] of u)
          for (let h of Fe(p, g)) d.has(h) || (d.add(h), f.push(h));
        return f;
      },
      r = (u, d) =>
        d != null &&
        (0, q.safeMatches)(
          u,
          (0, q.elementTargetSelector)((0, ie.pair)(d[0], d[1]))
        ) === !0,
      o = (u, d) => u.some((f) => r(d, [f[0], f[1]])),
      s = (u, d, f, p, g, h) => {
        if (f || p || !g || g[0] === h || d.length <= 1) return null;
        let y = new Set(),
          w = [];
        for (let [b, m] of d) {
          let E = r(u, [b, m]) ? [u] : Fe(b, m);
          for (let v of E) y.has(v) || (y.add(v), w.push(v));
        }
        return w;
      },
      i = (u, d, f, p, g, h) => {
        let y = fa(f, h.triggerKey),
          w = (0, G.readInstPath)(u),
          b =
            w && (!y.length || y.some((v) => v[0] === w[0] && v[1] === w[1]))
              ? w
              : null,
          m = (p ?? g)?.[1]?.assignedInstances,
          E = h.fromTriggerElement(
            d,
            (v) => (!m || o(m, v)) && (r(v, b) || y.some((T) => r(v, T)))
          );
        return E
          ? s(E, y, m, p, g, h.triggerKey) ?? [E]
          : m
          ? (y.length ? t(y) : b ? Fe(b[0], b[1]) : e).filter((T) => o(m, T))
          : !p && g && g[0] !== h.triggerKey && y.length
          ? t(y)
          : b
          ? Fe(b[0], b[1])
          : t(y);
      },
      a = (u, d, f, p, g, h, y) => {
        let w = fa(p, u.triggerKey),
          b = u.fromTriggerElement(
            f,
            (E) => (!g || o(g, E)) && w.some((v) => r(E, v))
          );
        if (b) return s(b, w, g, h, y, u.triggerKey) ?? [b];
        if (w.length) return t(w);
        let m = (0, G.readInstPath)(d);
        return m ? Fe(m[0], m[1]) : e;
      },
      c = (u, d) => {
        let f = d?.scope;
        if (f?.type !== "component" || !f.componentId) return !0;
        let p = (0, q.safeClosest)(
          u.parentElement ?? u,
          `[data-wf-component-id="${CSS.escape(f.componentId)}"]`
        );
        if (!p) return !1;
        if (!f.variants?.length) return !0;
        let g = p.getAttribute("data-wf-variant-state");
        return g != null && f.variants.includes(g);
      };
    n.addTargetResolver("id", {
      resolve: ([, u]) => {
        let [d, f] = Array.isArray(u) ? u : [u],
          p = d ? (0, q.safeGetElementById)(d) : null;
        return p ? (0, he.applyScope)([p], f) : e;
      },
    })
      .addTargetResolver("trigger-only", {
        resolve: ([, u], { triggerElement: d }) =>
          d ? (0, he.applyScope)([d], Array.isArray(u) ? u[1] : void 0) : e,
        isDynamic: !0,
        instanceSharingKey: ([, u, d]) => {
          if (Xr(d)) return;
          let f = Array.isArray(u) ? u[1] : void 0;
          return f === De.TargetScope.PARENT ? ga(void 0) : `trigger|${Jr(f)}`;
        },
      })
      .addTargetResolver("trigger-only-parent", {
        resolve: ([, u], { triggerElement: d }) => {
          if (!d) return e;
          let f = d.parentElement;
          return f instanceof HTMLElement
            ? (0, he.applyScope)([f], Array.isArray(u) ? u[1] : void 0)
            : e;
        },
        isDynamic: !0,
        instanceSharingKey: ([, u, d]) =>
          Xr(d) ? void 0 : ga(Array.isArray(u) ? u[1] : void 0),
      })
      .addTargetResolver("inst", {
        resolve: ([, u], { triggerElement: d }) => {
          if (!Array.isArray(u)) return e;
          let [f, p] = u,
            g = Array.isArray(f),
            h = g ? (0, ie.pair)(f[0], f[1]) : (0, ie.pair)(f, p),
            y = (0, q.safeQuerySelectorAll)(
              (0, q.elementTargetSelector)(h),
              document
            );
          if (!y?.length) return e;
          let w = [...y];
          if (!d) return (0, he.applyScope)(w, g ? p : void 0);
          let b = d.dataset.wfTarget;
          if (!b) return w;
          try {
            let m = JSON.parse(b),
              E = (0, ie.getFirst)(h),
              v = m.find((T) => (0, ie.getFirst)((0, ie.getFirst)(T)) === E);
            return v
              ? (0, he.applyScope)(
                  w.filter((T) =>
                    (T.dataset.wfTarget || "").includes(
                      `${JSON.stringify((0, ie.getSecond)(v))}]`
                    )
                  ),
                  g ? p : void 0
                )
              : e;
          } catch {
            return e;
          }
        },
        isDynamic: !0,
        instanceSharingKey: ([, u, d]) => {
          if (Xr(d) || !Array.isArray(u)) return;
          let [f, p] = u,
            g = Array.isArray(f),
            h = g ? (0, ie.pair)(f[0], f[1]) : (0, ie.pair)(f, p);
          return `inst|${JSON.stringify(h)}|${Jr(g ? p : void 0)}`;
        },
      })
      .addTargetResolver("class", {
        resolve: ([, u]) => {
          let [d, f] = Array.isArray(u) ? u : [u],
            p = d ? (0, q.safeQuerySelectorAll)(`.${d}`, document) : null;
          return p ? (0, he.applyScope)([...p], f) : e;
        },
      })
      .addTargetResolver("selector", {
        resolve: ([, u]) => {
          let [d, f] = Array.isArray(u) ? u : [u],
            p = d ? (0, q.safeQuerySelectorAll)(d, document) : null;
          return p ? (0, he.applyScope)([...p], f) : e;
        },
      })
      .addTargetResolver("body", {
        resolve: () => [document.body],
        isPageLevel: !0,
      })
      .addTargetResolver("attribute", {
        resolve: ([, u]) => {
          let [d, f] = Array.isArray(u) ? u : [u],
            p = d ? (0, q.safeQuerySelectorAll)(d, document) : null;
          return p ? (0, he.applyScope)([...p], f) : e;
        },
      })
      .addTargetResolver("any-element", { resolve: () => e })
      .addTargetResolver("viewport", {
        resolve: () => [document.documentElement],
        isPageLevel: !0,
      });
    let l = {
      popover: {
        targets: da,
        backdropResolver: {
          resolve: (
            [, u],
            { triggerElement: d, interaction: f, trigger: p, causeTrigger: g }
          ) => {
            let h = (p ?? g)?.[1]?.assignedInstances,
              y = a(da, u, d, f, h, p, g);
            if (!y.length) return d || Yr(f?.id, []), e;
            let w = Gp(f),
              b = [],
              m = [];
            for (let E of y) {
              if (!E.id || !c(E, f)) continue;
              b.push(E);
              let v = w.some((S) => !S || o(S, E)),
                T = Ta(E, f?.id, v);
              T && (!h || o(h, E)) && m.push(T);
            }
            return (
              d || Yr(f?.id, b),
              p ? (m.length ? m : e) : h ? y.filter((E) => o(h, E)) : y
            );
          },
          buildTween: ua.buildBackdropTween,
          release: (u) => Yr(u, []),
          isDynamic: !0,
        },
      },
      modal: {
        targets: pa,
        backdropResolver: {
          resolve: (
            [, u],
            { triggerElement: d, interaction: f, trigger: p, causeTrigger: g }
          ) => {
            let h = (p ?? g)?.[1]?.assignedInstances,
              y = a(pa, u, d, f, h, p, g);
            return h ? y.filter((w) => o(h, w)) : y;
          },
          buildTween: ua.buildModalBackdropTween,
          isDynamic: !0,
        },
      },
    };
    for (let u of Object.keys(l)) {
      let { targets: d, backdropResolver: f } = l[u];
      n.addTargetResolver(`${u}-element`, {
        resolve: (
          [, p],
          { triggerElement: g, interaction: h, trigger: y, causeTrigger: w }
        ) => i(p, g, h, y, w, d),
        isDynamic: !0,
      }).addTargetResolver(`${u}-backdrop`, f);
    }
  }
});
var ba = O((ro) => {
  "use strict";
  Object.defineProperty(ro, "__esModule", { value: !0 });
  Object.defineProperty(ro, "TouchScrollGuard", {
    enumerable: !0,
    get: function () {
      return no;
    },
  });
  var va = Qe();
  function $p(n) {
    let e = n;
    for (; e && e !== document.body && e !== document.documentElement; ) {
      if (e instanceof HTMLElement) {
        let t = getComputedStyle(e).overflowY;
        if (
          (t === "auto" || t === "scroll" || t === "overlay") &&
          e.scrollHeight > e.clientHeight
        )
          return e;
      }
      e = e.parentElement;
    }
    return null;
  }
  var no = class {
    isScrolling = !1;
    toleranceDeg;
    refX = 0;
    refY = 0;
    lastY = 0;
    locked = null;
    effectFromBoundary = !1;
    scroller = null;
    maxScroll = 0;
    constructor(e, t, r) {
      this.toleranceDeg = r?.tolerance ?? 18;
      let o = (0, va.initScrollCache)();
      t.addEventListener("abort", o);
      let s = (c) => {
          let l = c.touches[0];
          l &&
            ((this.refX = l.clientX),
            (this.refY = l.clientY),
            (this.lastY = l.clientY),
            (this.locked = null),
            (this.effectFromBoundary = !1),
            (this.isScrolling = !1),
            (this.scroller = $p(c.target ?? e)),
            (this.maxScroll = this.scroller
              ? this.scroller.scrollHeight - this.scroller.clientHeight
              : document.documentElement.scrollHeight - window.innerHeight));
        },
        i = (c) => {
          let l = c.touches[0];
          if (!l) return;
          let u = l.clientY,
            d = l.clientX - this.refX,
            f = u - this.refY,
            p = u > this.lastY,
            g = u < this.lastY,
            h = this.scroller ? this.scroller.scrollTop : (0, va.getScrollY)(),
            y = this.maxScroll,
            w = h <= 1 && p,
            b = y > 0 && h >= y - 1 && g;
          this.locked === null && this.decide(d, f, w || b),
            this.locked === "scroll" &&
              (w || b) &&
              ((this.refX = l.clientX),
              (this.refY = u),
              (this.locked = "effect"),
              (this.effectFromBoundary = !0)),
            this.locked === "effect" &&
              this.effectFromBoundary &&
              !(w || b) &&
              ((this.refX = l.clientX),
              (this.refY = u),
              (this.locked = null),
              (this.effectFromBoundary = !1)),
            (this.lastY = u),
            (this.isScrolling =
              this.locked === "scroll" ||
              this.locked === null ||
              (this.locked === "effect" && !c.cancelable && !(w || b))),
            this.locked === "effect" && c.cancelable && c.preventDefault();
        },
        a = () => {
          (this.locked = null), (this.isScrolling = !1);
        };
      e.addEventListener("touchstart", s, { passive: !0, signal: t }),
        e.addEventListener("touchmove", i, { passive: !1, signal: t }),
        e.addEventListener("touchend", a, { passive: !0, signal: t }),
        e.addEventListener("touchcancel", a, { passive: !0, signal: t });
    }
    decide(e, t, r) {
      if (Math.abs(e) < 10 && Math.abs(t) < 10) return;
      Math.atan2(Math.abs(e), Math.abs(t)) * (180 / Math.PI) > this.toleranceDeg
        ? ((this.locked = "effect"), (this.effectFromBoundary = !1))
        : r
        ? ((this.locked = "effect"), (this.effectFromBoundary = !0))
        : (this.locked = "scroll");
    }
  };
});
var Ea = O((so) => {
  "use strict";
  Object.defineProperty(so, "__esModule", { value: !0 });
  Object.defineProperty(so, "VelocityController", {
    enumerable: !0,
    get: function () {
      return oo;
    },
  });
  var qp = {
    adaptiveMax: 2800,
    adaptAlpha: 0.05,
    adaptDecay: 0.99,
    hardMin: 600,
    hardMax: 4e3,
  };
  function Hp(n, e) {
    let t = Math.max(e.hardMin, Math.min(e.hardMax, n));
    (e.adaptiveMax = Math.max(t, e.adaptiveMax * e.adaptDecay)),
      (e.adaptiveMax += (t - e.adaptiveMax) * e.adaptAlpha),
      (e.adaptiveMax = Math.max(e.hardMin, Math.min(e.hardMax, e.adaptiveMax)));
  }
  var zp = (n) => n * n;
  function Wp(n, e, t, r) {
    let o = Math.hypot(n, e);
    Hp(o, t);
    let s = Math.max(1, t.adaptiveMax),
      i = zp(Math.min(1, o / s)),
      a = 0,
      c = 0;
    return (
      r.x && r.y
        ? o > 0 && ((a = n / o), (c = e / o))
        : r.x
        ? n !== 0 && (a = Math.sign(n))
        : r.y && e !== 0 && (c = Math.sign(e)),
      { n: i, dirX: a, dirY: c }
    );
  }
  var oo = class {
    config;
    velState;
    lastDirX;
    lastDirY;
    lastNormVelocity;
    get dirX() {
      return this.lastDirX;
    }
    get dirY() {
      return this.lastDirY;
    }
    constructor(e) {
      (this.config = e),
        (this.velState = { ...qp }),
        (this.lastDirX = 0),
        (this.lastDirY = 0),
        (this.lastNormVelocity = 0);
    }
    update(e, t) {
      let {
        n: r,
        dirX: o,
        dirY: s,
      } = Wp(e, t, this.velState, this.config.axes);
      (this.lastNormVelocity = r), (this.lastDirX = o), (this.lastDirY = s);
    }
    reset() {
      (this.lastDirX = 0), (this.lastDirY = 0), (this.lastNormVelocity = 0);
    }
    destroy() {
      this.reset();
    }
  };
});
var Sa = O((ao) => {
  "use strict";
  Object.defineProperty(ao, "__esModule", { value: !0 });
  Object.defineProperty(ao, "IntervalController", {
    enumerable: !0,
    get: function () {
      return io;
    },
  });
  var Kp = te(),
    Yp = 16,
    io = class {
      config;
      accum;
      lastX;
      lastY;
      initialized;
      cycleIndex;
      destroyed;
      constructor(e) {
        (this.config = e),
          (this.accum = 0),
          (this.lastX = 0),
          (this.lastY = 0),
          (this.initialized = !1),
          (this.cycleIndex = 0),
          (this.destroyed = !1),
          document.addEventListener(
            "visibilitychange",
            () => {
              document.visibilityState === "visible" && this.reset();
            },
            { signal: this.config.signal }
          );
      }
      get isActive() {
        return this.config.distance > 0;
      }
      update(e) {
        if (this.destroyed || !this.isActive) return;
        let { x: t, y: r, velocityFactor: o, dirX: s, dirY: i } = e;
        if (!this.initialized) {
          (this.lastX = t), (this.lastY = r), (this.initialized = !0);
          return;
        }
        let a = t - this.lastX,
          c = r - this.lastY;
        (this.lastX = t), (this.lastY = r);
        let { axes: l, distance: u } = this.config;
        l.x && l.y
          ? (this.accum += Math.hypot(a, c))
          : l.x
          ? (this.accum += Math.abs(a))
          : l.y && (this.accum += Math.abs(c));
        let d = 0;
        for (; this.accum >= u && d < Yp; ) {
          this.accum -= u;
          let f = {
            cursorPos: { x: t, y: r },
            velocityFactor: o,
            dirX: s,
            dirY: i,
          };
          this.config.channelManager.fireInterval?.(
            Kp.TIMELINE_ROLE_NAMES.INTERVAL,
            {
              targetIndex: this.cycleIndex++,
              element: this.config.element,
              pluginPayload: f,
            }
          ),
            d++;
        }
        this.accum >= u && (this.accum %= u);
      }
      reset() {
        (this.accum = 0), (this.initialized = !1), (this.cycleIndex = 0);
      }
      destroy() {
        (this.destroyed = !0), this.reset();
      }
    };
});
var Pa = O((lo) => {
  "use strict";
  Object.defineProperty(lo, "__esModule", { value: !0 });
  Object.defineProperty(lo, "fireMouseMoveInterval", {
    enumerable: !0,
    get: function () {
      return lh;
    },
  });
  var Xp = te(),
    Ca = It(),
    co = new Set(["x", "y"]),
    Qp = new Set(["scale", "scaleX", "scaleY"]),
    wa = new WeakMap(),
    Oa = new WeakMap();
  function Zp(n) {
    let e = wa.get(n);
    return (
      e ||
        ((e = {
          activeIntervalEls: new Map(),
          intervalClones: new Set(),
          baselineValues: new Map(),
        }),
        wa.set(n, e)),
      e
    );
  }
  function Jp(n, e, t, r) {
    let o = Oa.get(n);
    o || ((o = new Set()), Oa.set(n, o)),
      !o.has(t) &&
        (o.add(t),
        r(() => {
          let s = e.activeIntervalEls.get(t);
          if (s)
            for (let i of s)
              e.intervalClones.has(i) &&
                (i.isConnected && i.remove(), e.intervalClones.delete(i));
          e.activeIntervalEls.delete(t),
            e.baselineValues.delete(t),
            o.delete(t);
        }));
  }
  function Aa(n) {
    if (n)
      for (let e in n) {
        if (!co.has(e)) continue;
        let t = n[e];
        (typeof t == "string" && (t.startsWith("+=") || t.startsWith("-="))) ||
          ((typeof t == "number" || typeof t == "string") && (n[e] = `+=${t}`));
      }
  }
  var eh = /^random\((.*)\)([a-z%]*)$/i,
    th = /^-?\d*\.?\d+$/;
  function nh(n, e) {
    let t = eh.exec(n);
    if (!t) return null;
    let r = t[1] ?? "",
      o = t[2] ?? "",
      s = r.startsWith("[") && r.endsWith("]"),
      a = (s ? r.slice(1, -1) : r).split(",").map((l) => l.trim());
    if (!a.every((l) => th.test(l))) return null;
    let c = a
      .map((l, u) => {
        let d = Number(l);
        return !s && u >= 2 ? Math.abs(e(d) - e(0)) : e(d);
      })
      .join(", ");
    return `random(${s ? `[${c}]` : c})${o}`;
  }
  function _a(n, e, t, r) {
    if (n)
      for (let o in n) {
        let s = n[o];
        if (typeof s != "number" && typeof s != "string") continue;
        let i = !1,
          a = typeof s == "string" ? s : "";
        typeof s == "string" &&
          (s.startsWith("+=") || s.startsWith("-=")) &&
          ((i = !0), (a = (s.startsWith("-=") ? "-" : "") + s.slice(2)));
        let c, l;
        if (co.has(o)) {
          let p = o === "y" ? r : t;
          (c = (g) => g * e * p), (l = !0);
        } else if (o === "rotation") {
          let p = Math.abs(t) >= Math.abs(r) ? t : -r;
          (c = (g) => g * e * p), (l = i);
        } else
          Qp.has(o)
            ? ((c = i ? (p) => p * e : (p) => 1 + (p - 1) * e), (l = i))
            : ((c = (p) => p * e), (l = i));
        if (typeof s == "string" && a.startsWith("random(")) {
          let p = nh(a, c);
          if (p == null) continue;
          n[o] = l ? `+=${p}` : p;
          continue;
        }
        let u,
          d = "";
        if (typeof s == "number") u = s;
        else {
          if (((u = parseFloat(a)), isNaN(u))) continue;
          d = a.replace(/^-?[\d.]+/, "");
        }
        let f = c(u);
        n[o] = l ? `+=${f}${d}` : f;
      }
  }
  function rh(n, e) {
    let t = n.getOneShotTimelineContext(e),
      r = t?.timelineDef;
    if (!t || !r?.actions?.length) return null;
    let o = r.triggerMetadata,
      s = o?.pluginConfig?.type === "mouseMove" ? o.pluginConfig : void 0;
    return o?.role !== "interval" && !s
      ? null
      : {
          oneShot: t,
          mouseMoveMeta: s ?? { type: "mouseMove" },
          axes: o?.axes,
        };
  }
  function oh(n, e, t, r, o) {
    let s = n.cloneNode(!0);
    s.removeAttribute("style"),
      s.removeAttribute("id"),
      s.removeAttribute("data-w-id"),
      s.setAttribute(Ca.TRANSIENT_IX3_CLONE_ATTR, "true"),
      (s.style.position = "absolute"),
      (s.style.margin = "0"),
      (s.style.pointerEvents = "none"),
      n.insertAdjacentElement("beforebegin", s);
    let i = e.baselineValues.get(o)?.get(n);
    return i && r.set(s, { ...i }), e.intervalClones.add(s), t.add(s), s;
  }
  function sh(n, e) {
    let t = [],
      r = new Set();
    for (let o of n.timelineDef.actions)
      for (let s in o.properties) {
        let i = n.getActionTweenConfig(o, s, [e]);
        if (i) {
          for (let a of [i.to, i.from])
            if (a)
              for (let c of Object.keys(a)) co.has(c) ? t.push(c) : r.add(c);
        }
      }
    return { clearProps: t, baselineProps: r };
  }
  function ih(n, e, t, r, o) {
    let { clearProps: s, baselineProps: i } = sh(n, t);
    if (i.size > 0) {
      let a = {};
      for (let l of i) a[l] = e.getProperty(t, l);
      let c = r.baselineValues.get(o);
      c || ((c = new WeakMap()), r.baselineValues.set(o, c)), c.set(t, a);
    }
    s.length !== 0 && e.set(t, { clearProps: s.join(",") });
  }
  function Ia(n) {
    if (n)
      for (let e in n) {
        let t = n[e];
        typeof t == "function" &&
          "legacyExpression" in t &&
          (n[e] = t.legacyExpression);
      }
  }
  function ah(n, e, t) {
    return (r, o, s) => {
      Ia(s.to),
        Ia(s.from),
        (
          o.pluginConfig?.type === "mouseMove"
            ? o.pluginConfig.velocityInfluence
            : !1
        )
          ? n != null && (_a(s.to, n, e, t), s.from && _a(s.from, n, e, t))
          : (Aa(s.to), s.from && Aa(s.from));
    };
  }
  function ch(n, e, t, r, o, s, i, a) {
    let [c] = t;
    if (c && (n.set(c, { zIndex: r + 1 + o }, 0), !(!s || (!i && !a))))
      for (let l of t) {
        let u = l.getBoundingClientRect(),
          d = {};
        if (i) {
          let f = Number(e.getProperty(l, "x")) || 0;
          d.x = s.x - (u.left + u.width / 2 - f);
        }
        if (a) {
          let f = Number(e.getProperty(l, "y")) || 0;
          d.y = s.y - (u.top + u.height / 2 - f);
        }
        n.set(l, d, 0);
      }
  }
  function Ra(n) {
    for (let e of n) e();
    n.clear();
  }
  function Ma(n, e, t) {
    n.activeIntervalEls.get(e)?.delete(t),
      n.intervalClones.has(t) &&
        (t.isConnected && t.remove(), n.intervalClones.delete(t));
  }
  var lh = ({
    coordinator: n,
    timelineId: e,
    element: t,
    options: r,
    animation: o,
  }) => {
    if (!o.hasGsap()) return;
    let s = r.targetIndex;
    if (s == null) return;
    let i = rh(n, e);
    if (!i) return;
    let { oneShot: a, mouseMoveMeta: c, axes: l } = i,
      u = Zp(n),
      d = a
        .getFirstActionTargets(t)
        .filter((L) => !(0, Ca.isTransientIX3Clone)(L));
    if (!d.length) return;
    let f = [d[s % d.length]],
      p = f,
      g = f[0],
      h = u.activeIntervalEls.get(e);
    h || ((h = new Set()), u.activeIntervalEls.set(e, h)),
      h.has(g) ? (p = [oh(g, u, h, o, e)]) : (ih(a, o, g, u, e), h.add(g));
    let y = p[0],
      w = l?.x === !1 && l?.y === !1,
      b = w || (l?.x ?? c?.setMouseX ?? !0),
      m = w || (l?.y ?? c?.setMouseY ?? !0),
      E = (0, Xp.narrowMouseMoveIntervalPayload)(r.pluginPayload),
      v = E.cursorPos,
      T = E.velocityFactor,
      S = E.dirX ?? 0,
      _ = E.dirY ?? 0,
      A = new Set(),
      R = a.buildActionTimeline({
        targets: p,
        cleanupBucket: A,
        varsTransform: ah(T, S, _),
        beforeTweens: (L) => {
          ch(L, o, p, d.length, s, v, b, m);
        },
      });
    if (!R) {
      Ra(A), Ma(u, e, y);
      return;
    }
    let M = null,
      C = !1,
      I = (L) => {
        C || ((C = !0), M?.(), L && R.kill(), Ra(A), Ma(u, e, y));
      };
    (M = a.registerCleanup(() => I(!0))),
      R.eventCallback("onComplete", () => {
        I(!1);
      }),
      Jp(n, u, e, a.registerCleanup);
  };
});
var Da = O((po) => {
  "use strict";
  Object.defineProperty(po, "__esModule", { value: !0 });
  Object.defineProperty(po, "buildMouseMove", {
    enumerable: !0,
    get: function () {
      return vh;
    },
  });
  var ae = te(),
    tt = Qe(),
    uh = ba(),
    fh = Ea(),
    dh = Sa(),
    ph = Pa(),
    hh = 50,
    xa = 50,
    uo = null;
  function gh() {
    return (
      uo === null &&
        (uo = "ontouchstart" in window || navigator.maxTouchPoints > 0),
      uo
    );
  }
  var Na = 0,
    Fa = 0,
    Ct = 0,
    be = null;
  function mh() {
    (Ct += 1),
      be ||
        ((be = () => {
          (Na = window.innerWidth), (Fa = window.innerHeight);
        }),
        be(),
        window.addEventListener("resize", be));
    let n = !1;
    return () => {
      n ||
        ((n = !0),
        (Ct = Math.max(0, Ct - 1)),
        Ct === 0 &&
          be &&
          (window.removeEventListener("resize", be), (be = null)));
    };
  }
  var Pt = (n) => Math.max(0, Math.min(1, n));
  function yh(n, e, t) {
    return e === t || n === t || (n < t && e > t) || (n > t && e < t);
  }
  function Ve(n, e, t) {
    let r = n.tween;
    (n.tween = null),
      (n.takeoverTarget = null),
      (n.proxy.value = e),
      (n.lastValue = e),
      n.channel?.setProgress(e),
      t && r?.kill();
  }
  function La(n, e) {
    if (n.tween) {
      if (n.proxy.value === e) {
        Ve(n, e, !0);
        return;
      }
      let t = n.tweenTarget - n.proxy.value,
        r = e - n.proxy.value;
      if (t * r < 0) {
        Ve(n, e, !0);
        return;
      }
      if (Math.abs(r) > 2 * Math.abs(t)) {
        Ve(n, e, !0);
        return;
      }
      n.takeoverTarget = e;
      return;
    }
    (n.proxy.value = e), (n.lastValue = e), n.channel?.setProgress(e);
  }
  function fo(n) {
    let e = n.tween;
    (n.tween = null), (n.takeoverTarget = null), e?.kill();
  }
  function ka(n, e, t, r) {
    fo(e), (e.lastValue = e.proxy.value), (e.tweenTarget = t);
    let o = n.to(e.proxy, {
      value: t,
      duration: r,
      ease: "power2.out",
      onUpdate: () => {
        let s = e.proxy.value,
          i = e.takeoverTarget;
        if (i != null && yh(e.lastValue, s, i)) {
          Ve(e, i, !0);
          return;
        }
        (e.lastValue = s), e.channel?.setImmediate(s);
      },
      onComplete: () => {
        let s = e.takeoverTarget;
        (e.tween = null), (e.takeoverTarget = null), s != null && Ve(e, s, !1);
      },
    });
    if (!o) {
      Ve(e, t, !1);
      return;
    }
    e.tween = o;
  }
  function Th(n, e) {
    let t = Math.max(n, e);
    return 0.1 + Math.min(t / 0.5, 1) * 0.5;
  }
  function vh(n) {
    n.addTrigger("mouse-move", (e, t, r, o) => {
      let s = e[1].pluginConfig,
        i = e[2]?.[0] === ae.IX3_WF_EXTENSION_KEYS.VIEWPORT;
      return (
        o({
          type: "continuous",
          setup: (a) => {
            let { animation: c } = a;
            if (!c.hasGsap() || !c.hasObserver()) return tt.noop;
            let l = i ? mh() : tt.noop;
            a.registerIntervalHandler(
              ae.IX3_WF_EXTENSION_KEYS.MOUSE_MOVE,
              ph.fireMouseMoveInterval
            );
            let u = s?.smoothness ?? hh,
              d = (s?.restingState?.x ?? xa) / 100,
              f = (s?.restingState?.y ?? xa) / 100,
              p = a.registerChannel({
                role: ae.TIMELINE_ROLE_NAMES.MOUSE_X,
                initialValue: d,
                element: t,
                smoothing: u,
              }),
              g = a.registerChannel({
                role: ae.TIMELINE_ROLE_NAMES.MOUSE_Y,
                initialValue: f,
                element: t,
                smoothing: u,
              }),
              h = new AbortController(),
              { signal: y } = h,
              w = a.getMetadata(ae.TIMELINE_ROLE_NAMES.INTERVAL),
              b = {
                x: w?.axes?.x !== !1 || w?.axes?.y === !1,
                y: w?.axes?.y !== !1 || w?.axes?.x === !1,
              },
              m = w
                ? new dh.IntervalController({
                    distance:
                      w.distance ?? ae.DEFAULT_MOUSE_MOVE_INTERVAL_DISTANCE,
                    axes: b,
                    channelManager: a,
                    element: t,
                    signal: y,
                  })
                : null,
              E = m ? new fh.VelocityController({ axes: b }) : null,
              v = {
                proxy: { value: d },
                channel: p,
                tween: null,
                takeoverTarget: null,
                lastValue: d,
                tweenTarget: d,
              },
              T = {
                proxy: { value: f },
                channel: g,
                tween: null,
                takeoverTarget: null,
                lastValue: f,
                tweenTarget: f,
              },
              S = !1,
              _ = (V, X) => !!V.channel && a.hasActions(X),
              A = (V, X) => {
                let z = Th(
                  _(v, ae.TIMELINE_ROLE_NAMES.MOUSE_X)
                    ? Math.abs(V - v.proxy.value)
                    : 0,
                  _(T, ae.TIMELINE_ROLE_NAMES.MOUSE_Y)
                    ? Math.abs(X - T.proxy.value)
                    : 0
                );
                ka(c, v, V, z), ka(c, T, X, z);
              },
              R = gh(),
              M = i ? document.documentElement : t,
              C = null;
            R && (C = new uh.TouchScrollGuard(M, y));
            let I = null,
              L = () => {
                I = null;
              },
              F = () => (I || (I = t.getBoundingClientRect()), I);
            if (!i) {
              let V = new ResizeObserver(L);
              V.observe(t),
                y.addEventListener("abort", () => V.disconnect()),
                window.addEventListener("scroll", L, {
                  passive: !0,
                  capture: !0,
                  signal: y,
                }),
                window.visualViewport &&
                  window.visualViewport.addEventListener("resize", L, {
                    signal: y,
                  });
            }
            let H;
            try {
              if (
                ((H = c.createObserver({
                  target: M,
                  type: R ? "pointer,touch" : "pointer",
                  tolerance: 0,
                  onMove: (V) => {
                    if (C?.isScrolling || !a.isPreviewEnabled()) return;
                    let X = V.x ?? 0,
                      z = V.y ?? 0,
                      _e,
                      ce;
                    if (i)
                      (_e = Pt(X / Math.max(1, Na))),
                        (ce = Pt(z / Math.max(1, Fa)));
                    else {
                      let me = F();
                      (_e = Pt((X - me.left) / Math.max(1, me.width))),
                        (ce = Pt((z - me.top) / Math.max(1, me.height)));
                    }
                    S ? (La(v, _e), La(T, ce)) : ((S = !0), A(_e, ce)),
                      a.publishChannel(
                        ae.MOUSE_MOVE_CHANNELS.POSITION,
                        { x: X, y: z, triggerEl: t, isViewport: i },
                        t
                      ),
                      E &&
                        (E.update(V.velocityX, V.velocityY),
                        m.update({
                          x: X,
                          y: z,
                          velocityFactor: E.lastNormVelocity,
                          dirX: E.dirX,
                          dirY: E.dirY,
                        }));
                  },
                })),
                !H)
              )
                return m?.destroy(), E?.destroy(), h.abort(), l(), tt.noop;
            } catch {
              return m?.destroy(), E?.destroy(), h.abort(), l(), tt.noop;
            }
            let Q = () => {
              a.isPreviewEnabled() &&
                ((S = !1),
                A(d, f),
                E?.reset(),
                a.publishChannel(ae.MOUSE_MOVE_CHANNELS.LEAVE, void 0, t),
                m?.reset());
            };
            return (
              i
                ? (M.addEventListener("mouseleave", Q, { signal: y }),
                  window.addEventListener("blur", Q, { signal: y }))
                : t.addEventListener("mouseleave", Q, { signal: y }),
              M.addEventListener("touchend", Q, { signal: y, passive: !0 }),
              M.addEventListener("touchcancel", Q, { signal: y, passive: !0 }),
              () => {
                H.kill(),
                  h.abort(),
                  fo(v),
                  fo(T),
                  m?.destroy(),
                  E?.destroy(),
                  l();
              }
            );
          },
        }),
        tt.noop
      );
    });
  }
});
var Ya = O((yo) => {
  "use strict";
  Object.defineProperty(yo, "__esModule", { value: !0 });
  function bh(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  bh(yo, {
    COMPONENT_RUNTIMES: function () {
      return Lt;
    },
    MODAL_TRIGGER_CONTRACT: function () {
      return Ha;
    },
    POPOVER_TRIGGER_CONTRACT: function () {
      return qa;
    },
    build: function () {
      return Sh;
    },
    buildTriggerContracts: function () {
      return Ch;
    },
  });
  var nt = K(),
    N = te(),
    ge = xe(),
    Be = Qe(),
    mo = to(),
    Eh = Da();
  function Sh(n) {
    wh(n), Oh(n), (0, Eh.buildMouseMove)(n), Ah(n), _h(n);
    for (let { overlay: t } of Object.values(Lt)) Lh(n, t), Fh(n, t);
    Bh(n),
      Uh(n),
      n.addTrigger("load", (t, r, o, s) => {
        let i = t[1],
          a = !1,
          c = () => {
            a || ((a = !0), s({ target: r }));
          };
        switch (i.pluginConfig?.triggerPoint) {
          case "immediate":
            return c(), Be.noop;
          case "fullyLoaded":
            return document.readyState === "complete"
              ? (c(), Be.noop)
              : o.addEventListener(window, "load", c);
          case "DOMContentLoaded":
          default:
            return document.readyState === "complete" ||
              document.readyState === "interactive"
              ? (c(), Be.noop)
              : o.addEventListener(document, "DOMContentLoaded", c);
        }
      }),
      n.addTrigger("focus", (t, r, o, s) => {
        let i = t[1];
        return o.addEventListener(
          r,
          i.pluginConfig?.useFocusWithin ? "focusin" : "focus",
          s,
          { delegate: !i.pluginConfig?.useFocusWithin }
        );
      }),
      n.addTrigger("blur", (t, r, o, s) => {
        let i = t[1];
        return o.addEventListener(
          r,
          i.pluginConfig?.useFocusWithin ? "focusout" : "blur",
          s,
          { delegate: !i.pluginConfig?.useFocusWithin }
        );
      });
    let e = (t, r, o, s) => (s({ target: r }), Be.noop);
    n.addTrigger("scroll", e),
      n.addTrigger("scroll-scrub", e),
      n.addTrigger("scroll-actions", e),
      n.addTrigger("scroll-direction", e),
      n.addTrigger("custom", (t, r, o, s) => {
        let a = t[1].pluginConfig?.eventName;
        return a
          ? o.addEventListener(r, a, s, { delegate: !1, kind: "custom" })
          : Be.noop;
      }),
      n.addTrigger("change", (t, r, o, s) =>
        o.addEventListener(r, "change", s)
      );
  }
  function wh(n) {
    let e = new WeakMap();
    n.addTrigger("click", (t, r, o, s) => {
      let [, i] = t,
        a = t[2]?.[0],
        c = Object.values(Lt).some(({ elementBackdropKey: f }) => f === a),
        l = !1,
        u = c
          ? o.addEventListener(r, "pointerdown", (f) => {
              l = Va(f, r);
            })
          : Be.noop,
        d = o.addEventListener(
          r,
          "click",
          (f) => {
            if (c) {
              let w = l;
              if (((l = !1), !w || f.detail === 0 || !Va(f, r))) return;
            }
            let p = i.pluginConfig?.click,
              g = e.get(r) || new WeakMap();
            e.set(r, g);
            let y = (g.get(t) || 0) + 1;
            switch ((g.set(t, y), p)) {
              case "each": {
                s(f);
                break;
              }
              case "first": {
                y === 1 && s(f);
                break;
              }
              case "second": {
                y === 2 && s(f);
                break;
              }
              case "odd": {
                y % 2 === 1 && s(f);
                break;
              }
              case "even": {
                y % 2 === 0 && s(f);
                break;
              }
              case "custom": {
                let w = i.pluginConfig?.custom;
                w && y === w && s(f);
                break;
              }
              default:
                s(f);
            }
          },
          { delegate: !0 }
        );
      return () => {
        d(), u(), e.delete(r);
      };
    });
  }
  function Va(n, e) {
    if (n.target !== e) return !1;
    let { clientX: t, clientY: r } = n,
      o = e.getBoundingClientRect();
    return t < o.left || t > o.right || r < o.top || r > o.bottom;
  }
  function Oh(n) {
    let e = new WeakMap();
    n.addTrigger("hover", (t, r, o, s) => {
      let [, i] = t,
        a = [],
        c = i.pluginConfig?.multiTimeline,
        l = i.pluginConfig?.eventMode,
        u = l !== "leave",
        d = l !== "enter";
      if (c === !0)
        return (
          u &&
            a.push(
              o.addEventListener(r, "mouseenter", () =>
                s({
                  type: "timeline-role",
                  role: N.TIMELINE_ROLE_NAMES.MOUSE_ENTER,
                })
              )
            ),
          d &&
            a.push(
              o.addEventListener(r, "mouseleave", () =>
                s({
                  type: "timeline-role",
                  role: N.TIMELINE_ROLE_NAMES.MOUSE_LEAVE,
                })
              )
            ),
          () => {
            a.forEach((p) => p()), (a.length = 0);
          }
        );
      if (c === !1) {
        if (
          i.control === void 0 ||
          i.control === "togglePlayReverse" ||
          i.control === "togglePlayReverseFlipEase"
        ) {
          let g =
            i.control === "togglePlayReverseFlipEase"
              ? "reverseFlipEase"
              : "reverse";
          if (
            (u &&
              a.push(
                o.addEventListener(r, "mouseenter", () =>
                  s({ type: "playback-control", control: "play" })
                )
              ),
            d)
          ) {
            let h = u ? g : "play";
            a.push(
              o.addEventListener(r, "mouseleave", () =>
                s({ type: "playback-control", control: h })
              )
            );
          }
        } else
          u && a.push(o.addEventListener(r, "mouseenter", (g) => s(g))),
            d && a.push(o.addEventListener(r, "mouseleave", (g) => s(g)));
        return () => {
          a.forEach((g) => g()), (a.length = 0);
        };
      }
      let f = (p, g) => {
        if ((i.pluginConfig?.type ?? "mouseenter") !== g) return;
        let y = i.pluginConfig?.hover || "each",
          w = e.get(r) || new Map();
        e.set(r, w);
        let m = (w.get(g) || 0) + 1;
        switch ((w.set(g, m), y)) {
          case "each": {
            s(p);
            break;
          }
          case "first": {
            m === 1 && s(p);
            break;
          }
          case "second": {
            m === 2 && s(p);
            break;
          }
          case "odd": {
            m % 2 === 1 && s(p);
            break;
          }
          case "even": {
            m % 2 === 0 && s(p);
            break;
          }
          case "custom": {
            let E = i.pluginConfig?.custom;
            E && m === E && s(p);
            break;
          }
          default:
            s(p);
        }
      };
      return (
        a.push(
          o.addEventListener(r, "mouseenter", (p) => {
            f(p, "mouseenter");
          })
        ),
        a.push(
          o.addEventListener(r, "mouseover", (p) => {
            f(p, "mouseover");
          })
        ),
        a.push(
          o.addEventListener(r, "mouseleave", (p) => {
            f(p, "mouseleave");
          })
        ),
        () => {
          a.forEach((p) => p()), (a.length = 0), e.delete(r);
        }
      );
    });
  }
  function Ua(n, e) {
    n.addTrigger(e, (t, r, o, s) => {
      let i = t[1].pluginConfig?.event,
        a =
          i === N.TIMELINE_ROLE_NAMES.OPEN || i === N.TIMELINE_ROLE_NAMES.CLOSE
            ? i
            : void 0,
        c = "IX3_COMPONENT_STATE_CHANGE";
      return o.addEventListener(r, c, (l) => {
        let u = l.detail;
        if (!u || typeof u != "object") return;
        let { component: d, state: f } = u;
        d !== e ||
          !f ||
          (a && f !== a) ||
          s({ type: "timeline-role", role: f });
      });
    });
  }
  function Ah(n) {
    Ua(n, "navbar");
  }
  function _h(n) {
    Ua(n, "dropdown");
  }
  var Ee = new WeakMap();
  function Ih(n, e) {
    let t = (Ee.get(n) ?? 0) + 1;
    Ee.set(n, t), n.setAttribute(e, "");
  }
  function Rh(n, e) {
    let t = (Ee.get(n) ?? 1) - 1;
    if (t > 0) {
      Ee.set(n, t);
      return;
    }
    Ee.delete(n), n.removeAttribute(e);
  }
  var Mh = {
      key: "popover",
      stateEvent: N.IX3_POPOVER_STATE_EVENT,
      animatedAttribute: N.POPOVER_ANIMATED_ATTRIBUTE,
      commandEvent: ge.POPOVER_COMMAND_EVENT,
      isShowing: Nh,
      fromTriggerElement: mo.popoverFromTriggerElement,
    },
    $a = (n) => ({
      roles: [N.TIMELINE_ROLE_NAMES.OPEN, N.TIMELINE_ROLE_NAMES.CLOSE],
      emitsRolesAlways: !0,
      ownsRoleSet: !0,
      container: n,
    }),
    qa = $a("[popover]"),
    Ha = $a("." + ge.MODAL_CLASS);
  function Ch(n) {
    for (let { overlay: e, contract: t } of Object.values(Lt))
      n.addTriggerContract(e.key, t);
  }
  var Ph = {
      key: "modal",
      stateEvent: N.IX3_MODAL_STATE_EVENT,
      animatedAttribute: N.MODAL_ANIMATED_ATTRIBUTE,
      commandEvent: ge.MODAL_COMMAND_EVENT,
      isShowing: (n) => n.open === !0,
      fromTriggerElement: mo.modalFromTriggerElement,
    },
    Lt = {
      popover: { overlay: Mh, contract: qa },
      modal: {
        overlay: Ph,
        contract: Ha,
        elementBackdropKey: N.IX3_WF_EXTENSION_KEYS.MODAL_BACKDROP,
      },
    },
    Ba = new WeakMap();
  function za(n) {
    n.released || ((n.released = !0), n.done?.());
  }
  function xh(n, e) {
    let t = Ba.get(n);
    if (t) return t;
    let r = { claims: 0, released: !1, dispatching: !0, done: e };
    return (
      Ba.set(n, r),
      Promise.resolve().then(() => {
        (r.dispatching = !1), r.claims === 0 && za(r);
      }),
      r
    );
  }
  function Wa(n) {
    n.claims++;
    let e = !1;
    return () => {
      e || ((e = !0), --n.claims <= 0 && !n.dispatching && za(n));
    };
  }
  function Lh(n, e) {
    n.addTrigger(e.key, (t, r, o, s) => {
      let i = t[1].pluginConfig?.event,
        a =
          i === N.TIMELINE_ROLE_NAMES.OPEN || i === N.TIMELINE_ROLE_NAMES.CLOSE
            ? i
            : void 0;
      Ih(r, e.animatedAttribute);
      let c = () => Rh(r, e.animatedAttribute),
        l = new Set(),
        u = o.addEventListener(r, e.stateEvent, (d) => {
          let f = d.detail;
          if (!f || typeof f != "object") return;
          let { state: p, done: g } = f,
            h = xh(d, typeof g == "function" ? g : void 0);
          if (
            p !== N.TIMELINE_ROLE_NAMES.OPEN &&
            p !== N.TIMELINE_ROLE_NAMES.CLOSE
          )
            return;
          if (p === N.TIMELINE_ROLE_NAMES.OPEN) Y.delete(r), Se.delete(r);
          else {
            let w = Y.get(r);
            w?.delete(t), w && w.size === 0 && Y.delete(r);
          }
          if (a && p !== a) return;
          p === N.TIMELINE_ROLE_NAMES.CLOSE && Se.set(r, h);
          let y = Wa(h);
          l.add(y),
            s({
              type: "timeline-role",
              role: p,
              onComplete: () => {
                l.delete(y), y();
              },
            });
        });
      return () => {
        Ee.get(r) === 1 &&
          (Y.has(r) || e.isShowing(r)) &&
          (Y.delete(r), go(e, r, ge.POPOVER_ANIMATION_CLOSE_COMMAND)),
          Ee.get(r) === 1 && Se.delete(r),
          c(),
          u();
        for (let d of l) d();
        l.clear();
      };
    });
  }
  function ja(n, e, t) {
    let r = e.length > 1 ? n.fromTriggerElement(t, (o) => e.includes(o)) : null;
    return r ? [r] : e;
  }
  function kh(n, e) {
    if (!n.isShowing(e) || Y.has(e)) return !1;
    let t = Se.get(e);
    return !t || t.released;
  }
  function Nh(n) {
    try {
      return n.matches(":popover-open");
    } catch {
      return !1;
    }
  }
  function go(n, e, t, r) {
    let o = e.ownerDocument.defaultView;
    if (!o) return;
    let s =
      t === ge.POPOVER_ANIMATION_OPEN_COMMAND
        ? { type: t, source: r }
        : { type: t };
    e.dispatchEvent(new o.CustomEvent(n.commandEvent, { detail: s }));
  }
  function Fh(n, e) {
    n.addRoleAppliedQuery(
      e.key,
      (t, { elements: r, trigger: o, causeTrigger: s, causeElement: i }) => {
        if (!Ga(s, o)) return;
        let a = ja(e, r, i),
          c = (l) => kh(e, l);
        if (t === N.TIMELINE_ROLE_NAMES.OPEN) return a.every(c);
        if (t === N.TIMELINE_ROLE_NAMES.CLOSE) return !a.some(c);
      }
    ),
      n.addRoleActivationObserver(
        e.key,
        (t, { elements: r, trigger: o, causeTrigger: s, causeElement: i }) => {
          if (!Ga(s, o)) return;
          let a = ja(e, r, i);
          if (t === N.TIMELINE_ROLE_NAMES.OPEN) {
            for (let d of a)
              Y.delete(d),
                Se.delete(d),
                (!e.isShowing(d) || (s !== void 0 && s !== o)) &&
                  go(e, d, ge.POPOVER_ANIMATION_OPEN_COMMAND, i);
            return;
          }
          if (t !== N.TIMELINE_ROLE_NAMES.CLOSE) return;
          if (s === o) {
            for (let d of a) {
              let f = Y.get(d);
              f?.delete(o), f && f.size === 0 && Y.delete(d);
            }
            return;
          }
          let c = a.filter(e.isShowing);
          if (c.length === 0) return;
          let l = {},
            u = c.map((d) => {
              let f = Se.get(d);
              return f && !f.released ? Wa(f) : void 0;
            });
          for (let d of c) {
            let f = Y.get(d);
            f || ((f = new Map()), Y.set(d, f)), f.set(o, l);
          }
          return () => {
            for (let [d, f] of c.entries()) {
              let p = u[d];
              p && Promise.resolve().then(p);
              let g = Y.get(f);
              g?.get(o) === l &&
                (g.delete(o),
                !(g.size > 0) &&
                  Promise.resolve().then(() => {
                    if (Y.get(f) !== g || g.size > 0) return;
                    Y.delete(f);
                    let h = Se.get(f);
                    (h && !h.released) ||
                      go(e, f, ge.POPOVER_ANIMATION_CLOSE_COMMAND);
                  }));
            }
          };
        }
      );
  }
  var Y = new WeakMap(),
    Se = new WeakMap();
  function Ga(n, e) {
    if (!n || n === e) return !0;
    if (n[0] === e[0]) return !1;
    let t = n[1]?.assignedInstances;
    if (!t) return !0;
    let r = e[2],
      o = (0, ge.readInstPath)(r?.[1]);
    return o ? t.some(([s, i]) => s === o[0] && i === o[1]) : !1;
  }
  function Dh(n, e) {
    let t = n[1]?.assignedInstances;
    return t
      ? t.length
        ? [...new Set(t.flatMap(([r, o]) => (0, mo.popoversByPath)(r, o)))]
        : []
      : [e];
  }
  function Ka(n, e, t) {
    let r = n[1]?.pluginConfig?.firstWins === !0;
    for (let o of Dh(n, e)) t({ target: o, skipIfActive: !0, firstWins: r });
  }
  var Vh = 10;
  function Bh(n) {
    n.addTrigger("exit-intent", (e, t, r, o) => {
      if ((0, nt.getPageLevelTriggerState)(e).fired) return () => {};
      let s = !1,
        i,
        a = () => {
          i?.(), (i = void 0);
        };
      return (
        (i = r.addEventListener(
          t,
          "mouseout",
          (c) => {
            if (s) return;
            let l = c;
            l.relatedTarget == null &&
              (l.clientY > Vh ||
                (l.clientY > 0 &&
                  typeof l.movementY == "number" &&
                  l.movementY >= 0) ||
                ((s = !0),
                ((0, nt.getPageLevelTriggerState)(e).fired = !0),
                a(),
                Ka(e, t, o)));
          },
          {
            target: "document",
            delegate: !1,
            batch: !1,
            capture: !0,
            passive: !0,
          }
        )),
        a
      );
    });
  }
  var jh = [
      "pointermove",
      "pointerdown",
      "keydown",
      "scroll",
      "wheel",
      "touchstart",
      "touchmove",
    ],
    ho = 100,
    xt = new WeakMap();
  function Gh(n, e) {
    let t = xt.get(e);
    if (!t) {
      let o = {
          waiters: new Set(),
          cleanups: [],
          lastResetAt: -ho,
          trailing: void 0,
        },
        s = () => {
          (o.trailing = void 0), (o.lastResetAt = performance.now());
          for (let a of o.waiters) a.restart();
        },
        i = () => {
          let a = performance.now() - o.lastResetAt;
          if (a >= ho) {
            o.trailing !== void 0 && clearTimeout(o.trailing), s();
            return;
          }
          o.trailing === void 0 && (o.trailing = setTimeout(s, ho - a));
        };
      (o.cleanups = jh.map((a) =>
        e.addEventListener(document.documentElement, a, () => i(), {
          target: "document",
          delegate: !1,
          batch: !1,
          capture: !0,
          passive: !0,
        })
      )),
        xt.set(e, o),
        (t = o);
    }
    let r = t;
    return (
      r.waiters.add(n),
      () => {
        if ((r.waiters.delete(n), !(r.waiters.size > 0))) {
          for (let o of r.cleanups) o();
          (r.cleanups.length = 0),
            r.trailing !== void 0 && clearTimeout(r.trailing),
            (r.trailing = void 0),
            xt.get(e) === r && xt.delete(e);
        }
      }
    );
  }
  function Uh(n) {
    n.addTrigger("duration", (e, t, r, o) => {
      if ((0, nt.getPageLevelTriggerState)(e).fired) return () => {};
      let s = e[1]?.pluginConfig,
        i = s?.mode,
        a =
          i === "idle" || i === "timeOnSite"
            ? i
            : N.DEFAULT_DURATION_TRIGGER_MODE,
        c = s?.duration ?? N.DEFAULT_DURATION_TRIGGER_SECONDS,
        u =
          (Number.isFinite(c)
            ? Math.min(
                Math.max(c, (0, N.minimumDurationSeconds)(a)),
                N.DURATION_TRIGGER_SECONDS_RANGE.max
              )
            : N.DEFAULT_DURATION_TRIGGER_SECONDS) * 1e3,
        d,
        f = !1,
        p = () => {},
        g = () => {
          f ||
            ((f = !0),
            ((0, nt.getPageLevelTriggerState)(e).fired = !0),
            (d = void 0),
            p(),
            Ka(e, t, o));
        };
      if (a === "timeOnSite") {
        let b = Date.now(),
          m = (0, nt.getPageLevelTriggerState)(e),
          E = m.deadline,
          v = typeof window.__wf_design < "u",
          T = E ?? (v ? b + u : b - performance.now() + u);
        return (
          E === void 0 && (m.deadline = T),
          (d = setTimeout(g, Math.max(0, T - b))),
          () => {
            d !== void 0 && clearTimeout(d);
          }
        );
      }
      let h = () => {
        f || (d !== void 0 && clearTimeout(d), (d = setTimeout(g, u)));
      };
      d = setTimeout(g, u);
      let y = Gh({ restart: h }, r),
        w = !1;
      return (
        (p = () => {
          w || ((w = !0), y());
        }),
        () => {
          d !== void 0 && clearTimeout(d), p();
        }
      );
    });
  }
});
var je = O((To) => {
  "use strict";
  Object.defineProperty(To, "__esModule", { value: !0 });
  function $h(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  $h(To, {
    resolveToNumber: function () {
      return qh;
    },
    resolveToString: function () {
      return Hh;
    },
  });
  function qh(n, e) {
    if (typeof n == "number") return n;
    if (typeof n == "string") {
      let t = n;
      if (t.startsWith("var(")) {
        let o = t.slice(4, -1).split(",")[0]?.trim() ?? "";
        if (!o || ((t = getComputedStyle(e).getPropertyValue(o).trim()), !t))
          return;
      }
      let r = parseFloat(t);
      return isNaN(r) ? void 0 : r;
    }
  }
  function Hh(n, e) {
    if (typeof n == "string") {
      if (n.startsWith("var(")) {
        let t = n.slice(4, -1).split(",")[0]?.trim() ?? "";
        return (t && getComputedStyle(e).getPropertyValue(t).trim()) || void 0;
      }
      return n;
    }
  }
});
var Ja = O((Eo) => {
  "use strict";
  Object.defineProperty(Eo, "__esModule", { value: !0 });
  function zh(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  zh(Eo, {
    buildMouseFollowAction: function () {
      return Zh;
    },
    forTestSuite: function () {
      return Xh;
    },
  });
  var vo = te(),
    kt = Qe(),
    Wh = 0.5,
    Nt = 50;
  function Kh(n) {
    let e = 2166136261;
    for (let t = 0; t < n.length; t++)
      (e ^= n.charCodeAt(t)), (e = Math.imul(e, 16777619));
    return e >>> 0;
  }
  function Yh(n) {
    let e = n >>> 0;
    return () => {
      e = (e + 1831565813) | 0;
      let t = Math.imul(e ^ (e >>> 15), 1 | e);
      return (
        (t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  function Xa(n, e, t) {
    if (n <= 1) return [0];
    if (typeof e == "number") {
      let r = Math.max(0, Math.min(n - 1, Math.floor(e))),
        o = [r];
      for (let s = 1; o.length < n; s++)
        r + s < n && o.push(r + s), r - s >= 0 && o.push(r - s);
      return o;
    }
    switch (e) {
      case "start":
        return Array.from({ length: n }, (r, o) => o);
      case "center": {
        let r = [],
          o = Math.floor((n - 1) / 2);
        r.push(o);
        for (let s = 1; r.length < n; s++)
          o + s < n && r.push(o + s), o - s >= 0 && r.push(o - s);
        return r;
      }
      case "random": {
        let r = t != null && t !== "" ? Yh(Kh(t)) : Math.random,
          o = Array.from({ length: n }, (s, i) => i);
        for (let s = n - 1; s > 0; s--) {
          let i = Math.floor(r() * (s + 1));
          [o[s], o[i]] = [o[i], o[s]];
        }
        return o;
      }
      case "edges": {
        let r = [],
          o = 0,
          s = n - 1;
        for (; o <= s; ) r.push(o), o !== s && r.push(s), o++, s--;
        return r;
      }
      case "end":
      default:
        return Array.from({ length: n }, (r, o) => n - 1 - o);
    }
  }
  function bo(n) {
    if (n == null) return Nt;
    let e = typeof n == "number" ? n * 1e3 : parseFloat(n);
    return Number.isFinite(e) && e >= 0 ? e : Nt;
  }
  var rt = (n) => {
      if (typeof n != "string") return 0.5;
      let e = /^(-?\d+(?:\.\d+)?)%$/.exec(n.trim());
      if (e) return Math.max(0, Math.min(1, parseFloat(e[1]) / 100));
      let t = n.trim().toLowerCase();
      return t === "left" || t === "top"
        ? 0
        : t === "right" || t === "bottom"
        ? 1
        : 0.5;
    },
    Qa = (n, e) => {
      if (n?.amount != null) {
        let t = bo(n.amount),
          r = e > 1 ? t / (e - 1) : Nt;
        return Math.max(1, r);
      }
      return n?.each != null ? Math.max(1, bo(n.each)) : 1;
    },
    Za = (n) => {
      if (!n) return { x: 0.5, y: 0.5 };
      if (typeof n == "string") {
        let [e, t] = n.trim().split(/\s+/);
        return { x: rt(e ?? "50%"), y: rt(t ?? "50%") };
      }
      return { x: rt(n.x), y: rt(n.y) };
    },
    Xh = {
      DEFAULT_STAGGER_MS: Nt,
      computeMouseFollowSmoothingMs: Qa,
      getChainOrder: Xa,
      parseAnchor: Za,
      parseAnchorAxis: rt,
      staggerEachToMs: bo,
    };
  function Qh(n, e, t, r) {
    if (!t.length) return;
    let o = r?.animation;
    if (!o?.hasGsap()) return;
    let s =
        typeof window < "u" &&
        typeof window.matchMedia == "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      i = e,
      a = i?.leaveBehavior ?? "return",
      c = i?.onEnter ?? "animate",
      l = r?.timelineRole,
      u = l === "mouseX" ? "x" : l === "mouseY" ? "y" : i?.axis ?? "x",
      d = u,
      f = i?.followMode;
    if (
      f != null &&
      f !== "full" &&
      f !== (0, vo.getSingleAxisMouseFollowMode)(u)
    )
      return;
    let p = Za(i?.anchor),
      g = u === "x" ? p.x : p.y,
      h = t.map((P) => o.getProperty(P, d)),
      y = t.map((P) => o.quickSetter(P, d, "px"));
    if (y.some((P) => P == null)) return;
    let w = y,
      b = (0, kt.initScrollCache)(),
      m = t.map((P) => {
        let k = P.getBoundingClientRect();
        return u === "x"
          ? k.left + k.width * g
          : k.top + k.height * g + (0, kt.getScrollY)();
      }),
      E = n.timing?.stagger,
      v = t.length,
      T = Qa(E, v),
      S = E?.from,
      A = Xa(
        v,
        typeof S == "number" ||
          S === "start" ||
          S === "center" ||
          S === "edges" ||
          S === "end" ||
          S === "random"
          ? S
          : "end",
        i?.groupId ?? i?.syncedActionId
      );
    if (A.length === 0) return;
    let R = new Float64Array(v),
      M = A[0],
      C = { value: m[M] ?? 0 },
      I = null,
      L = !1,
      F = 0,
      H = null,
      Q = !1,
      V = null,
      X = performance.now(),
      z = 0,
      _e = () => {
        let P = performance.now(),
          k = Math.min(P - X, 100);
        X = P;
        let W = 1 - Math.exp(-k / T),
          U = !1;
        for (let $ = 0; $ < A.length; $++) {
          let B = A[$],
            Ie;
          if ($ === 0) Ie = C.value;
          else {
            let Ts = A[$ - 1];
            Ie = m[Ts] + R[Ts];
          }
          let ys = Ie - m[B],
            Kt = ys - R[B];
          Math.abs(Kt) > Wh
            ? ((R[B] = R[B] + Kt * W), w[B](R[B]), (U = !0))
            : Kt !== 0 && ((R[B] = ys), w[B](R[B]));
        }
        I?.isActive() && (U = !0), U || ce();
      },
      ce = () => {
        Q && (V?.(), (V = null), (Q = !1));
      },
      me = (P) => {
        I?.kill(), (I = null), (z = 0), (C.value = P);
        for (let k = 0; k < A.length; k++) {
          let W = A[k],
            U = P - m[W];
          (R[W] = U), w[W](U);
        }
        ce();
      },
      sl = () => {
        I?.kill(), (I = null), (z = 0), (C.value = m[M] ?? 0);
        for (let P = 0; P < A.length; P++) {
          let k = A[P];
          (R[k] = 0), w[k](0);
        }
        ce();
      },
      fe = () => {
        Q || ((X = performance.now()), (V = o.addTicker(_e)), (Q = !0));
      },
      il = (P, k) => {
        (H = P),
          (F = k
            ? u === "x"
              ? window.innerWidth
              : window.innerHeight
            : u === "x"
            ? P.offsetWidth
            : P.offsetHeight);
      },
      al = (P) => {
        H || il(P.triggerEl, P.isViewport);
        let k = u === "x" ? P.x : P.y + (0, kt.getScrollY)();
        if (s) {
          (L = !0), me(k);
          return;
        }
        if (L)
          if (I) {
            let W = Math.max(z - performance.now(), 50);
            I.kill();
            let U = o.to(C, {
              value: k,
              duration: W / 1e3,
              ease: "power2.out",
              onUpdate: fe,
              onComplete: () => {
                I === U && ((I = null), (z = 0));
              },
            });
            if (!U) {
              (C.value = k), fe();
              return;
            }
            I = U;
          } else C.value = k;
        else {
          if (((L = !0), c === "snap")) {
            me(k);
            return;
          }
          let W = Math.abs(k - C.value),
            $ = 0.1 + Math.min(W / (F || 1), 1) * 0.5;
          (z = performance.now() + $ * 1e3), I?.kill();
          let B = o.to(C, {
            value: k,
            duration: $,
            ease: "power2.out",
            onUpdate: fe,
            onComplete: () => {
              I === B && ((I = null), (z = 0));
            },
          });
          if (!B) {
            (C.value = k), fe();
            return;
          }
          I = B;
        }
        fe();
      },
      cl = () => {
        if (((L = !1), a === "stay")) {
          fe();
          return;
        }
        if (s) {
          sl();
          return;
        }
        let P = m[M] ?? 0,
          k = Math.abs(C.value - P),
          U = 0.1 + Math.min(k / (F || 1), 1) * 0.5;
        I?.kill();
        let $ = o.to(C, {
          value: P,
          duration: U,
          ease: "power2.out",
          onUpdate: fe,
          onComplete: () => {
            I === $ && (I = null);
          },
        });
        if (!$) {
          (C.value = P), fe();
          return;
        }
        I = $;
      },
      ll = r?.subscribeChannel?.(vo.MOUSE_MOVE_CHANNELS.POSITION, al),
      ul = r?.subscribeChannel?.(vo.MOUSE_MOVE_CHANNELS.LEAVE, cl),
      ms = new AbortController(),
      { signal: fl } = ms,
      Wt = 0,
      dl = () => {
        clearTimeout(Wt),
          (Wt = window.setTimeout(() => {
            H && (F = u === "x" ? H.offsetWidth : H.offsetHeight);
            for (let P = 0; P < t.length; P++) {
              let k = t[P],
                W = o.getProperty(k, d),
                U = typeof W == "number" ? W : parseFloat(String(W)),
                $ = Number.isFinite(U) ? U : 0,
                B = k.getBoundingClientRect(),
                Ie = u === "x" ? B.left + B.width * g : B.top + B.height * g;
              (m[P] = u === "x" ? Ie - $ : Ie - $ + (0, kt.getScrollY)()),
                (R[P] = $);
            }
            if (!L) {
              let P = m[M];
              P !== void 0 &&
                (I?.isActive() && (I.kill(), (I = null)), (C.value = P));
            }
          }, 250));
      };
    return (
      window.addEventListener("resize", dl, { signal: fl }),
      () => {
        I?.kill(), ce(), clearTimeout(Wt), ms.abort(), ll?.(), ul?.(), b();
        for (let P = 0; P < t.length; P++) o.set(t[P], { [d]: h[P] });
      }
    );
  }
  function Zh(n) {
    n.addAction("mouse-follow", {
      requiresTriggerElementContext: !0,
      createCustomTween: (e, t, r, o, s, i, a) => Qh(t, r, s, a),
    });
  }
});
var rc = O((Oo) => {
  "use strict";
  Object.defineProperty(Oo, "__esModule", { value: !0 });
  function Jh(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Jh(Oo, {
    applyAdditive: function () {
      return sg;
    },
    formatRandom: function () {
      return wo;
    },
    formatRandomArray: function () {
      return tc;
    },
    isAdditiveValue: function () {
      return eg;
    },
    isRandomArrayValue: function () {
      return tg;
    },
    isRandomValue: function () {
      return So;
    },
    makeClamp: function () {
      return ig;
    },
    makeRandomArrayPicker: function () {
      return og;
    },
    makeRandomPicker: function () {
      return rg;
    },
  });
  function So(n) {
    if (typeof n != "object" || n === null) return !1;
    let e = n;
    return (
      e.type === "ix3-random" &&
      typeof e.min == "number" &&
      typeof e.max == "number" &&
      (e.step === void 0 || typeof e.step == "number") &&
      (e.unit === void 0 || typeof e.unit == "string")
    );
  }
  function eg(n) {
    if (typeof n != "object" || n === null) return !1;
    let e = n;
    return (
      e.type === "ix3-additive" &&
      (typeof e.value == "number" || So(e.value)) &&
      (e.unit === void 0 || typeof e.unit == "string")
    );
  }
  function tg(n) {
    if (typeof n != "object" || n === null) return !1;
    let e = n;
    return (
      e.type === "ix3-random-array" &&
      Array.isArray(e.values) &&
      e.values.every((t) => typeof t == "number" || typeof t == "string") &&
      (e.unit === void 0 || typeof e.unit == "string")
    );
  }
  function wo(n, e) {
    let t = n.unit ?? e ?? "",
      r = n.step != null ? `, ${n.step}` : "";
    return `random(${n.min}, ${n.max}${r})${t}`;
  }
  function tc(n, e) {
    let t = n.unit ?? e ?? "";
    return `random([${n.values.join(", ")}])${t}`;
  }
  function ec(n) {
    let [e = "", t] = String(n).split("e"),
      r = (e.split(".")[1] || "").length;
    return t === void 0 ? r : Math.max(0, r - Number(t));
  }
  function ng(n, e) {
    if (n <= 1) return 0;
    if (e === void 0) return Math.floor(Math.random() * n);
    let t = Math.floor(Math.random() * (n - 1));
    return t < e ? t : t + 1;
  }
  function nc(n, e, t) {
    let r = new WeakMap(),
      o = (s, i) => {
        let a = ng(n, r.get(i));
        return r.set(i, a), e(a);
      };
    return (o.legacyExpression = t), o;
  }
  function rg(n) {
    let e = n.unit ?? "",
      t = (u) => (e ? `${u}${e}` : u),
      r = wo(n);
    if (!n.step) {
      let { min: u, max: d } = n,
        f = (p, g) => t(u + Math.random() * (d - u));
      return (f.legacyExpression = r), f;
    }
    let o = Math.abs(n.step),
      s = Math.min(n.min, n.max),
      i = Math.max(n.min, n.max),
      a = Math.round((i - s) / o),
      c = Math.max(ec(s), ec(o)),
      l = 10 ** c;
    return nc(
      a + 1,
      (u) => {
        let d = s + u * o,
          f = c ? Math.round(d * l) / l : d;
        return t(Math.min(i, Math.max(s, f)));
      },
      r
    );
  }
  function og(n) {
    let e = n.unit ?? "",
      t = [...new Set(n.values)];
    return nc(
      t.length,
      (r) => {
        let o = t[r] ?? 0;
        return typeof o == "number" && e ? `${o}${e}` : o;
      },
      tc(n)
    );
  }
  function sg(n, e) {
    let t = n.unit ?? e ?? "";
    return So(n.value) ? `+=${wo(n.value, t)}` : `+=${n.value}${t}`;
  }
  function ig(n, e) {
    let t = (r) => (r < n ? n : r > e ? e : r);
    return (r) => {
      if (typeof r == "number") return t(r);
      let o = parseFloat(r);
      if (Number.isNaN(o)) return r;
      let s = t(o);
      return s === o
        ? r
        : `${s}${r.replace(/^\s*[+-]?[\d.]+(?:e[+-]?\d+)?/i, "")}`;
    };
  }
});
var _o = O((Ao) => {
  "use strict";
  Object.defineProperty(Ao, "__esModule", { value: !0 });
  function ag(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  ag(Ao, {
    build: function () {
      return dg;
    },
    createStyleTweenConfig: function () {
      return ac;
    },
  });
  var ot = je(),
    cg = Ja(),
    D = rc();
  function oc(n, e) {
    return e != null && typeof n == "string" && n.startsWith("var(")
      ? (0, ot.resolveToString)(n, e) ?? n
      : n;
  }
  var sc = new Set(["opacity", "autoAlpha"]),
    lg = new Set(["scale", "scaleX", "scaleY", "z", "transformPerspective"]),
    ug = new Set(["xPercent", "yPercent"]),
    ic = new Set(["width", "height"]);
  function Ft(n) {
    return n.startsWith("+=") || n.startsWith("-=") || n.startsWith("random(");
  }
  function fg(n) {
    if (sc.has(n)) return (0, D.makeClamp)(0, 1);
    if (lg.has(n) || ic.has(n)) return (0, D.makeClamp)(0, Number.MAX_VALUE);
  }
  function Dt(n) {
    return (
      (0, D.isRandomValue)(n) ||
      (0, D.isAdditiveValue)(n) ||
      (0, D.isRandomArrayValue)(n)
    );
  }
  function Vt(n, e) {
    let t = sc.has(n) ? 100 : 1,
      r = t !== 1 || ug.has(n),
      o = (s) => ({
        type: "ix3-random",
        min: s.min / t,
        max: s.max / t,
        step: s.step != null ? s.step / t : void 0,
      });
    if ((0, D.isRandomArrayValue)(e)) {
      let s = r
        ? {
            type: "ix3-random-array",
            values: e.values.map((i) => (typeof i == "number" ? i / t : i)),
          }
        : e;
      return (0, D.makeRandomArrayPicker)(s);
    }
    if ((0, D.isRandomValue)(e)) return (0, D.makeRandomPicker)(r ? o(e) : e);
    if (r) {
      let s = (0, D.isRandomValue)(e.value) ? o(e.value) : e.value / t;
      return (0, D.applyAdditive)({ type: "ix3-additive", value: s });
    }
    return (0, D.applyAdditive)(e);
  }
  function ac(n, e) {
    let t = { to: {}, from: {} },
      r = e?.[0];
    for (let o in n) {
      let s = n[o],
        i = Array.isArray(s) ? s[1] : s,
        a = Array.isArray(s) ? s[0] : void 0,
        c = Dt(i) ? Vt(o, i) : oc(i, r),
        l = Dt(a) ? Vt(o, a) : a !== void 0 ? oc(a, r) : void 0;
      c != null && (t.to[o] = c),
        l != null && !(0, D.isAdditiveValue)(i) && (t.from[o] = l),
        ic.has(o) &&
          (Dt(i) || Dt(a)) &&
          (t.modifiers || (t.modifiers = {}),
          (t.modifiers[o] = (0, D.makeClamp)(0, Number.MAX_VALUE)));
    }
    return t;
  }
  function dg(n) {
    (0, cg.buildMouseFollowAction)(n),
      n
        .addAction("class", {
          createCustomTween: (e, t, r, o, s, i) => {
            let a = r.class,
              c = a?.selectors || [],
              l = a?.operation,
              u = c
                ? s.map((f) => ({ element: f, classList: [...f.classList] }))
                : [],
              d = () => {
                if (!(!l || !c))
                  for (let f of s)
                    l === "addClass"
                      ? c.forEach((p) => f.classList.add(p))
                      : l === "removeClass"
                      ? c.forEach((p) => f.classList.remove(p))
                      : l === "toggleClass" &&
                        c.forEach((p) => f.classList.toggle(p));
              };
            return (
              e.to(
                {},
                { duration: 0.001, onComplete: d, onReverseComplete: d },
                !i || i === 0 ? 0.001 : i
              ),
              () => {
                if (c) {
                  for (let f of u)
                    if (
                      f.element &&
                      (f.element instanceof HTMLElement &&
                        (f.element.className = ""),
                      f.element.classList)
                    )
                      for (let p of f.classList) f.element.classList.add(p);
                }
              }
            );
          },
        })
        .addAction("style", { createTweenConfig: ac })
        .addAction("transform", {
          createTweenConfig: (e, t) => {
            let r = { to: {}, from: {} },
              o = t?.[0];
            for (let s in e) {
              let i = e[s],
                a = Array.isArray(i) ? i[1] : i,
                c = Array.isArray(i) ? i[0] : void 0,
                l = (0, D.isAdditiveValue)(a),
                u =
                  (0, D.isRandomValue)(a) || (0, D.isRandomArrayValue)(a) || l,
                d =
                  (0, D.isRandomValue)(c) ||
                  (0, D.isRandomArrayValue)(c) ||
                  (0, D.isAdditiveValue)(c);
              if (u || d) {
                let f = fg(s);
                f &&
                  (r.modifiers || (r.modifiers = {}),
                  (r.modifiers[s] = f),
                  s === "autoAlpha" && (r.modifiers.opacity = f),
                  s === "scale" &&
                    ((r.modifiers.scaleX = f), (r.modifiers.scaleY = f))),
                  u && (a = Vt(s, a)),
                  d && (c = Vt(s, c));
              }
              switch (s) {
                case "autoAlpha":
                case "opacity": {
                  if (a != null && typeof a == "string" && !Ft(a)) {
                    let f = o ? (0, ot.resolveToNumber)(a, o) : parseFloat(a);
                    a = f !== void 0 ? f / 100 : a;
                  }
                  if (c != null && typeof c == "string" && !Ft(c)) {
                    let f = o ? (0, ot.resolveToNumber)(c, o) : parseFloat(c);
                    c = f !== void 0 ? f / 100 : c;
                  }
                  break;
                }
                case "transformOrigin": {
                  typeof i == "string"
                    ? ((a = a || i), (c = a))
                    : typeof c == "string"
                    ? (a = c)
                    : typeof a == "string" && (c = a);
                  break;
                }
                case "xPercent":
                case "yPercent": {
                  if (a != null && typeof a == "string" && !Ft(a)) {
                    let f = o ? (0, ot.resolveToNumber)(a, o) : parseFloat(a);
                    a = f !== void 0 ? f : a;
                  }
                  if (c != null && typeof c == "string" && !Ft(c)) {
                    let f = o ? (0, ot.resolveToNumber)(c, o) : parseFloat(c);
                    c = f !== void 0 ? f : c;
                  }
                  break;
                }
              }
              a != null && (r.to[s] = a), c != null && !l && (r.from[s] = c);
            }
            return r;
          },
        });
  }
});
var fc = O((Io) => {
  "use strict";
  Object.defineProperty(Io, "__esModule", { value: !0 });
  Object.defineProperty(Io, "buildLottieAction", {
    enumerable: !0,
    get: function () {
      return hg;
    },
  });
  var cc = xe(),
    pg = je();
  function hg(n) {
    n.addAction("lottie", {
      createCustomTween: (e, t, r, o, s, i) => {
        let a = r.lottie;
        if (!a || !s.length || !window.Webflow) return;
        let c = window.Webflow.require?.("lottie");
        if (!c) return;
        let l = [],
          u = [],
          d = !1;
        for (let f of s) {
          let p = uc(a.from, f, lc.FROM),
            g = uc(a.to, f, lc.TO);
          f.setAttribute(cc.LOTTIE_IX_CONTROLLED_ATTRIBUTE, ""),
            st.set(f, (st.get(f) ?? 0) + 1),
            u.push(f);
          let h = c.createInstance(f);
          if (!h) continue;
          l.push(h);
          let y = () => {
            if (d) return;
            let w = h.frames,
              b = Math.round(p * w),
              m = Math.round(g * w);
            h.gsapFrame === null && (h.gsapFrame = b);
            let E = o;
            E.ease || (E = { ...E, ease: "none" }),
              e.fromTo(h, { gsapFrame: b }, { gsapFrame: m, ...E }, i || 0);
          };
          h.isLoaded ? y() : h.onDataReady(y);
        }
        return () => {
          d = !0;
          for (let f of l) f.goToFrameAndStop(0), (f.gsapFrame = null);
          for (let f of u) {
            let p = (st.get(f) ?? 1) - 1;
            p > 0
              ? st.set(f, p)
              : (st.delete(f),
                f.removeAttribute(cc.LOTTIE_IX_CONTROLLED_ATTRIBUTE));
          }
        };
      },
    });
  }
  var st = new WeakMap(),
    lc = { DURATION: 1, FROM: 0, TO: 1 };
  function uc(n, e, t) {
    if (typeof n == "number") return n;
    let r = (0, pg.resolveToNumber)(n, e);
    return r !== void 0 ? r / 100 : t;
  }
});
var Mo = O((Ro) => {
  "use strict";
  Object.defineProperty(Ro, "__esModule", { value: !0 });
  Object.defineProperty(Ro, "RIVE_CONSTANTS", {
    enumerable: !0,
    get: function () {
      return gg;
    },
  });
  var gg = { MINIMUM_TIME: 0.001, MAX_BYTE_VALUE: 255 };
});
var xo = O((Po) => {
  "use strict";
  Object.defineProperty(Po, "__esModule", { value: !0 });
  function mg(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  mg(Po, {
    clearSurfaceCache: function () {
      return yg;
    },
    surfaceCache: function () {
      return Co;
    },
  });
  var Co = new WeakMap();
  function yg(n, e) {
    if (!e) return;
    let t = `${e.name}:${e.instanceName ?? ""}`,
      r = Co.get(n);
    r && (r.delete(t), r.size === 0 && Co.delete(n));
  }
});
var it = O((Lo) => {
  "use strict";
  Object.defineProperty(Lo, "__esModule", { value: !0 });
  function Tg(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Tg(Lo, {
    parseVmKey: function () {
      return Eg;
    },
    vmKey: function () {
      return vg;
    },
  });
  function vg(n, e, t) {
    return `vm:${n}:${e}:${t}`;
  }
  var bg = new Set([
    "string",
    "number",
    "boolean",
    "color",
    "enum",
    "trigger",
    "artboard",
  ]);
  function Eg(n) {
    if (!n.startsWith("vm:")) return null;
    let e = n.lastIndexOf(":"),
      t = n.slice(e + 1);
    if (!bg.has(t)) return null;
    let r = n.slice(3, e),
      o = r.indexOf(":");
    return o === -1
      ? null
      : { vmName: r.slice(0, o), propName: r.slice(o + 1), propType: t };
  }
});
var Bt = O((ko) => {
  "use strict";
  Object.defineProperty(ko, "__esModule", { value: !0 });
  function Sg(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Sg(ko, {
    getVmiProperty: function () {
      return dc;
    },
    storeOriginalValues: function () {
      return Og;
    },
  });
  var wg = it();
  function Og(n, e) {
    let t = { viewModelProperties: {} };
    for (let r of n) Ag(e, r.propertyName, r.propertyType, t);
    return t;
  }
  function Ag(n, e, t, r) {
    let o = (0, wg.vmKey)(n.name, e, t);
    if (!(o in r.viewModelProperties)) {
      if (t === "artboard") {
        let i = n.riveInstance.viewModelInstance?.artboard?.(e)?.name;
        i != null && (r.viewModelProperties[o] = i);
        return;
      }
      let s = n.riveInstance.viewModelInstance
        ? _g(n.riveInstance.viewModelInstance, t, e)
        : null;
      s != null && (r.viewModelProperties[o] = s);
    }
  }
  function dc(n, e, t) {
    switch (e) {
      case "number":
        return n.number(t);
      case "boolean":
        return n.boolean(t);
      case "string":
        return n.string(t);
      case "color":
        return n.color(t);
      case "enum":
        return n.enum(t);
      default:
        return null;
    }
  }
  function _g(n, e, t) {
    let r = dc(n, e, t);
    return r ? r.value : void 0;
  }
});
var Fo = O((No) => {
  "use strict";
  Object.defineProperty(No, "__esModule", { value: !0 });
  Object.defineProperty(No, "parseColorToAARRGGBB", {
    enumerable: !0,
    get: function () {
      return Rg;
    },
  });
  var Ig = Mo();
  function Rg(n) {
    let e = n.trim();
    if (!e) return null;
    try {
      let { red: t, green: r, blue: o, alpha: s } = Cg(e);
      return t === void 0 || r === void 0 || o === void 0
        ? null
        : ((Math.round(s * Ig.RIVE_CONSTANTS.MAX_BYTE_VALUE) << 24) |
            (t << 16) |
            (r << 8) |
            o) >>>
            0;
    } catch {
      return null;
    }
  }
  var we = null;
  function Mg(n) {
    if (!we) {
      let e = document.createElement("canvas");
      if (((e.width = 1), (e.height = 1), (we = e.getContext("2d")), !we))
        return null;
    }
    return (
      (we.fillStyle = "#000000"),
      (we.fillStyle = n),
      we.fillStyle === "#000000" && n.toLowerCase() !== "black"
        ? null
        : we.fillStyle
    );
  }
  function pc(n, e, t) {
    let r = (1 - Math.abs(2 * t - 1)) * e,
      o = r * (1 - Math.abs(((n / 60) % 2) - 1)),
      s = t - r / 2,
      i,
      a,
      c;
    return (
      n >= 0 && n < 60
        ? ((i = r), (a = o), (c = 0))
        : n >= 60 && n < 120
        ? ((i = o), (a = r), (c = 0))
        : n >= 120 && n < 180
        ? ((i = 0), (a = r), (c = o))
        : n >= 180 && n < 240
        ? ((i = 0), (a = o), (c = r))
        : n >= 240 && n < 300
        ? ((i = o), (a = 0), (c = r))
        : ((i = r), (a = 0), (c = o)),
      {
        red: Math.round((i + s) * 255),
        green: Math.round((a + s) * 255),
        blue: Math.round((c + s) * 255),
      }
    );
  }
  function Cg(n) {
    let e,
      t,
      r,
      o = 1,
      s = n.replace(/\s/g, "").toLowerCase(),
      i = s;
    if (!i.startsWith("#") && !i.startsWith("rgb") && !i.startsWith("hsl")) {
      let a = Mg(s);
      a && (i = a);
    }
    if (i.startsWith("#")) {
      let a = i.substring(1);
      a.length === 3 || a.length === 4
        ? ((e = parseInt(a.charAt(0) + a.charAt(0), 16)),
          (t = parseInt(a.charAt(1) + a.charAt(1), 16)),
          (r = parseInt(a.charAt(2) + a.charAt(2), 16)),
          a.length === 4 && (o = parseInt(a.charAt(3) + a.charAt(3), 16) / 255))
        : (a.length === 6 || a.length === 8) &&
          ((e = parseInt(a.substring(0, 2), 16)),
          (t = parseInt(a.substring(2, 4), 16)),
          (r = parseInt(a.substring(4, 6), 16)),
          a.length === 8 && (o = parseInt(a.substring(6, 8), 16) / 255));
    } else if (i.startsWith("rgba")) {
      let a = i.match(/rgba\(([^)]+)\)/)?.[1]?.split(",");
      (e = parseInt(a?.[0] ?? "", 10)),
        (t = parseInt(a?.[1] ?? "", 10)),
        (r = parseInt(a?.[2] ?? "", 10)),
        (o = parseFloat(a?.[3] ?? ""));
    } else if (i.startsWith("rgb")) {
      let a = i.match(/rgb\(([^)]+)\)/)?.[1]?.split(",");
      (e = parseInt(a?.[0] ?? "", 10)),
        (t = parseInt(a?.[1] ?? "", 10)),
        (r = parseInt(a?.[2] ?? "", 10));
    } else if (i.startsWith("hsla")) {
      let a = i.match(/hsla\(([^)]+)\)/)?.[1]?.split(","),
        c = parseFloat(a?.[0] ?? ""),
        l = parseFloat(a?.[1]?.replace("%", "") ?? "") / 100,
        u = parseFloat(a?.[2]?.replace("%", "") ?? "") / 100;
      (o = parseFloat(a?.[3] ?? "")),
        ({ red: e, green: t, blue: r } = pc(c, l, u));
    } else if (i.startsWith("hsl")) {
      let a = i.match(/hsl\(([^)]+)\)/)?.[1]?.split(","),
        c = parseFloat(a?.[0] ?? ""),
        l = parseFloat(a?.[1]?.replace("%", "") ?? "") / 100,
        u = parseFloat(a?.[2]?.replace("%", "") ?? "") / 100;
      ({ red: e, green: t, blue: r } = pc(c, l, u));
    }
    if (
      Number.isNaN(e) ||
      Number.isNaN(t) ||
      Number.isNaN(r) ||
      Number.isNaN(o)
    )
      throw new Error(`Invalid color value: '${n}'`);
    return { red: e, green: t, blue: r, alpha: o };
  }
});
var Vo = O((Do) => {
  "use strict";
  Object.defineProperty(Do, "__esModule", { value: !0 });
  Object.defineProperty(Do, "setVmiValue", {
    enumerable: !0,
    get: function () {
      return kg;
    },
  });
  var Pg = it(),
    xg = Bt(),
    Lg = Fo();
  function kg(n, e, t, r, o, s) {
    let i = n.riveInstance.viewModelInstance;
    if (e === "trigger") {
      if (s) return;
      i?.trigger?.(t)?.fire?.();
      return;
    }
    if (!i) return;
    let a = (0, xg.getVmiProperty)(i, e, t);
    if (!a) return;
    let c = o?.viewModelProperties[(0, Pg.vmKey)(n.name, t, e)],
      l = s ? c ?? r : r,
      u = `${e}:${t}`;
    switch (e) {
      case "number":
        typeof l == "number" && ((a.value = l), (n.currentValues[u] = l));
        return;
      case "boolean":
        typeof l == "boolean" && ((a.value = l), (n.currentValues[u] = l));
        return;
      case "string":
        typeof l == "string" && ((a.value = l), (n.currentValues[u] = l));
        return;
      case "enum":
        typeof l == "string" && ((a.value = l), (n.currentValues[u] = l));
        return;
      case "color": {
        let d =
          typeof l == "number"
            ? l
            : typeof l == "string"
            ? (0, Lg.parseColorToAARRGGBB)(l)
            : null;
        d != null && ((a.value = d), (n.currentValues[u] = d));
        return;
      }
      default:
        return;
    }
  }
});
var gc = O((Bo) => {
  "use strict";
  Object.defineProperty(Bo, "__esModule", { value: !0 });
  function Ng(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Ng(Bo, {
    createCleanupFunction: function () {
      return Bg;
    },
    restoreViewModelProperties: function () {
      return hc;
    },
  });
  var Fg = it(),
    Dg = Vo(),
    Vg = xo();
  function hc(n, e, t) {
    let r = n.viewModelInstance ?? null;
    if (r)
      for (let [o, s] of Object.entries(t.viewModelProperties)) {
        let i = (0, Fg.parseVmKey)(o);
        if (!i || i.vmName !== e) continue;
        let a = { name: e, riveInstance: n, currentValues: {} };
        if (i.propType === "artboard") {
          if (typeof s != "string") continue;
          let c = r.artboard?.(i.propName),
            l = n.getArtboard?.(s);
          c && l && (c.value = l);
          continue;
        }
        (0, Dg.setVmiValue)(a, i.propType, i.propName, s);
      }
  }
  function Bg(n, e, t) {
    return () => {
      !e || !n || (hc(n, e.name, t), (0, Vg.clearSurfaceCache)(n, e));
    };
  }
});
var Tc = O((jo) => {
  "use strict";
  Object.defineProperty(jo, "__esModule", { value: !0 });
  function jg(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  jg(jo, {
    interpolateAARRGGBB: function () {
      return yc;
    },
    setupAnimateTimeline: function () {
      return $g;
    },
  });
  var Gg = Bt(),
    Ug = Fo(),
    mc = je();
  function yc(n, e, t) {
    let r = (n >>> 24) & 255,
      o = (n >>> 16) & 255,
      s = (n >>> 8) & 255,
      i = n & 255,
      a = (e >>> 24) & 255,
      c = (e >>> 16) & 255,
      l = (e >>> 8) & 255,
      u = e & 255,
      d = Math.round(r + (a - r) * t),
      f = Math.round(o + (c - o) * t),
      p = Math.round(s + (l - s) * t),
      g = Math.round(i + (u - i) * t);
    return ((d << 24) | (f << 16) | (p << 8) | g) >>> 0;
  }
  function $g(n, e, t, r, o, s) {
    if (t.length === 0) return;
    let i = e.riveInstance.viewModelInstance;
    if (i)
      for (let a of t) {
        if (
          a.value === null ||
          a.value === void 0 ||
          !(0, Gg.getVmiProperty)(i, a.propertyType, a.propertyName)
        )
          continue;
        let l,
          u = a.value;
        if (typeof u == "string" && u.startsWith("var(")) {
          if (
            (a.propertyType === "number"
              ? (l = (0, mc.resolveToNumber)(u, s))
              : a.propertyType === "color" &&
                (l = (0, mc.resolveToString)(u, s)),
            l === void 0)
          )
            continue;
        } else l = u;
        a.propertyType === "number"
          ? qg(e, n, a.propertyName, l, r, o)
          : a.propertyType === "color" && Hg(e, n, a.propertyName, l, r, o);
      }
  }
  function qg(n, e, t, r, o, s) {
    let i = n.riveInstance.viewModelInstance;
    if (!i) return;
    let a = i.number(t);
    if (!a) return;
    let c = typeof r == "number" ? r : parseFloat(String(r));
    if (isNaN(c)) return;
    let l = { v: a.value };
    e.to(
      l,
      {
        ...o,
        v: c,
        onStart() {
          let u = n.currentValues[`number:${t}`];
          (l.v = typeof u == "number" ? u : a.value), this.invalidate();
        },
        onUpdate: () => {
          a.value = l.v;
        },
      },
      s ?? 0
    );
  }
  function Hg(n, e, t, r, o, s) {
    let i = n.riveInstance.viewModelInstance;
    if (!i) return;
    let a = i.color(t);
    if (!a) return;
    let c = typeof r == "number" ? r : (0, Ug.parseColorToAARRGGBB)(String(r));
    if (c == null) return;
    let l = { fromPacked: a.value },
      u = { t: 0 };
    e.fromTo(
      u,
      { t: 0 },
      {
        ...o,
        t: 1,
        onStart() {
          let d = n.currentValues[`color:${t}`];
          (l.fromPacked = typeof d == "number" ? d : a.value),
            this.invalidate();
        },
        onUpdate: () => {
          a.value = yc(l.fromPacked, c, u.t);
        },
      },
      s ?? 0
    );
  }
});
var wc = O(($o) => {
  "use strict";
  Object.defineProperty($o, "__esModule", { value: !0 });
  function zg(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  zg($o, {
    resolveSurfaceArea: function () {
      return Uo;
    },
    setupAnimateAnimation: function () {
      return Zg;
    },
    setupAnimation: function () {
      return Qg;
    },
    setupTimeline: function () {
      return Sc;
    },
  });
  var vc = Mo(),
    Go = xo(),
    bc = Bt(),
    Ec = gc(),
    Wg = Vo(),
    Kg = Tc(),
    Yg = it(),
    jt = je();
  function Uo(n, e) {
    if (!e) return null;
    let t = `${e.name}:${e.instanceName ?? ""}`,
      r = Go.surfaceCache.get(n)?.get(t);
    if (r) return r;
    let s =
      (n.viewModelByName?.(e.name) ?? void 0)?.instanceByName?.(
        e.instanceName ?? ""
      ) ?? null;
    n.bindViewModelInstance?.(s);
    let i = { name: e.name, riveInstance: n, currentValues: {} },
      a = Go.surfaceCache.get(n);
    return a || ((a = new Map()), Go.surfaceCache.set(n, a)), a.set(t, i), i;
  }
  function Sc(n, e, t, r, o, s) {
    if (t.length === 0) return;
    for (let c of t) {
      if (
        c.propertyType === "trigger" ||
        c.propertyType === "artboard" ||
        c.value === null ||
        c.value === void 0
      )
        continue;
      let l = c.value,
        u;
      typeof l == "string" && l.startsWith("var(")
        ? (u =
            c.propertyType === "number"
              ? (0, jt.resolveToNumber)(l, s)
              : c.propertyType === "color"
              ? (0, jt.resolveToString)(l, s)
              : void 0)
        : (u = l),
        u !== void 0 &&
          (e.currentValues[`${c.propertyType}:${c.propertyName}`] = u);
    }
    let i = (c) => {
        for (let l of t) {
          if (
            (l.propertyType !== "trigger" && l.value === null) ||
            l.value === void 0
          )
            continue;
          let u,
            d = l.value;
          if (typeof d == "string" && d.startsWith("var(")) {
            if (
              (l.propertyType === "number"
                ? (u = (0, jt.resolveToNumber)(d, s))
                : l.propertyType === "color" &&
                  (u = (0, jt.resolveToString)(d, s)),
              u === void 0)
            )
              continue;
          } else u = d;
          Xg(e, l.propertyName, l.propertyType, u, r, c);
        }
      },
      a = { int: 0 };
    n.to(
      a,
      {
        int: 1,
        duration: vc.RIVE_CONSTANTS.MINIMUM_TIME,
        onStart: () => {
          i(!1);
        },
        onReverseComplete: () => {
          i(!0);
        },
      },
      o ?? vc.RIVE_CONSTANTS.MINIMUM_TIME
    );
  }
  function Xg(n, e, t, r, o, s) {
    if (t === "artboard") {
      if (typeof r != "string") return;
      let i = n.riveInstance.viewModelInstance?.artboard?.(e);
      if (!i) return;
      if (s) {
        let c = (0, Yg.vmKey)(n.name, e, t),
          l = o?.viewModelProperties[c];
        if (typeof l == "string") {
          let u = n.riveInstance.getArtboard?.(l);
          u && (i.value = u);
        }
        return;
      }
      let a = n.riveInstance.getArtboard?.(r);
      if (!a) return;
      i.value = a;
      return;
    }
    (0, Wg.setVmiValue)(n, t, e, r, o, s);
  }
  function Qg(n, e, t, r, o) {
    let s = e.animationSource,
      i = Uo(n, s);
    if (!i) return;
    let a = e.addedProperties ?? {},
      c = Object.values(a),
      l = (0, bc.storeOriginalValues)(c, i);
    return Sc(t, i, c, l, r, o), (0, Ec.createCleanupFunction)(n, s, l);
  }
  function Zg(n, e, t, r, o, s) {
    let i = e.animationSource,
      a = Uo(n, i);
    if (!a) return;
    let c = e.addedProperties ?? {},
      l = Object.values(c),
      u = (0, bc.storeOriginalValues)(l, a);
    return (
      (0, Kg.setupAnimateTimeline)(t, a, l, r, o, s),
      (0, Ec.createCleanupFunction)(n, i, u)
    );
  }
});
var Mc = O((qo) => {
  "use strict";
  Object.defineProperty(qo, "__esModule", { value: !0 });
  function Jg(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Jg(qo, {
    buildAnimateRiveAction: function () {
      return nm;
    },
    buildRiveAction: function () {
      return tm;
    },
  });
  var _c = wc();
  function Oc(n) {
    return (
      typeof n == "object" &&
      n !== null &&
      "loaded" in n &&
      typeof n.loaded == "boolean"
    );
  }
  function Ac(n) {
    !n.isPlaying && n.play && n.play();
  }
  function em(n, e, t) {
    let o = e.getInstance(n)?.rive,
      s = Oc(o) ? o : null;
    if (s?.loaded) return Ac(s), t(s, n);
    let i,
      a = !1,
      c = () => {
        if (a || !n.isConnected) return;
        let u = e.getInstance(n)?.rive,
          d = Oc(u) ? u : null;
        d?.loaded && (Ac(d), (i = t(d, n))),
          n.removeEventListener("w-rive-load", c);
      };
    return (
      n.addEventListener("w-rive-load", c),
      () => {
        (a = !0), n.removeEventListener("w-rive-load", c), i?.();
      }
    );
  }
  function Ic(n, e, t) {
    let r = [];
    for (let o of n) {
      let s = em(o, e, t);
      s && r.push(s);
    }
    if (r.length !== 0)
      return () => {
        for (let o of r) o();
      };
  }
  function Rc() {
    return window.Webflow ? window.Webflow.require?.("rive") ?? null : null;
  }
  function tm(n) {
    n.addAction("rive", {
      createCustomTween: (e, t, r, o, s, i) => {
        let a = r.rive;
        if (!a || !s.length) return;
        let c = Rc();
        if (c) return Ic(s, c, (l, u) => (0, _c.setupAnimation)(l, a, e, i, u));
      },
    });
  }
  function nm(n) {
    n.addAction("animate-rive", {
      createCustomTween: (e, t, r, o, s, i) => {
        let a = r.rive;
        if (!a || !s.length) return;
        let c = Rc();
        if (c)
          return Ic(s, c, (l, u) =>
            (0, _c.setupAnimateAnimation)(l, a, e, o, i, u)
          );
      },
    });
  }
});
var Oe = O((Ho) => {
  "use strict";
  Object.defineProperty(Ho, "__esModule", { value: !0 });
  function rm(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  rm(Ho, {
    checkTt: function () {
      return cm;
    },
    hasBBoxUpdate: function () {
      return im;
    },
    hasIntensity: function () {
      return om;
    },
    hasMatrixUpdate: function () {
      return am;
    },
    hasRenderOrder: function () {
      return sm;
    },
  });
  var Gt = K(),
    om = (n) => "intensity" in n,
    sm = (n) => "renderOrder" in n,
    im = (n) => "singleBBoxNeedsUpdate" in n && "recursiveBBoxNeedsUpdate" in n,
    am = (n) => "updateMatrix" in n && "updateMatrixWorld" in n,
    cm = (n, e) =>
      e === "from"
        ? n === Gt.TweenType.From || n === Gt.TweenType.FromTo
        : n === Gt.TweenType.To || n === Gt.TweenType.FromTo;
});
var Wo = O((zo) => {
  "use strict";
  Object.defineProperty(zo, "__esModule", { value: !0 });
  Object.defineProperty(zo, "colorDataToCss", {
    enumerable: !0,
    get: function () {
      return lm;
    },
  });
  var lm = ({ r: n, g: e, b: t, a: r }) => {
    let o = (l) => Math.round(Math.min(1, Math.max(0, l)) * 255),
      s = o(n),
      i = o(e),
      a = o(t);
    if (r === void 0 || r >= 1) return `rgba(${s}, ${i}, ${a}, 1)`;
    let c = Math.min(1, Math.max(0, r));
    return `rgba(${s}, ${i}, ${a}, ${c})`;
  };
});
var Cc = O((Ko) => {
  "use strict";
  Object.defineProperty(Ko, "__esModule", { value: !0 });
  Object.defineProperty(Ko, "storeOriginalState", {
    enumerable: !0,
    get: function () {
      return dm;
    },
  });
  var um = Oe(),
    fm = Wo(),
    dm = (n, e, t) => {
      let r = n.material,
        o = Array.isArray(r) ? r : r ? [r] : [],
        s = e.spline._scene.entityByUuid[t]?.color,
        i = s ? (0, fm.colorDataToCss)(s) : void 0,
        a = n.rotation;
      return {
        position: { ...n.position },
        rotation: { x: a._x ?? 0, y: a._y ?? 0, z: a._z ?? 0 },
        scale: { ...n.scale },
        ...(i ? { color: i } : {}),
        intensity: n.intensity,
        renderOrder: (0, um.hasRenderOrder)(n) ? n.renderOrder : void 0,
        materials: o?.map((c) => ({
          transparent: c.transparent,
          depthWrite: c.depthWrite,
          alpha: c.alpha,
          layers: (c.layers ?? []).map((l) => ({
            visible: l.visible,
            alpha: l.alpha,
            alphaOverride: l.alphaOverride,
            ior: l.ior,
            thickness: l.thickness,
          })),
        })),
      };
    };
});
var at = O((Yo) => {
  "use strict";
  Object.defineProperty(Yo, "__esModule", { value: !0 });
  Object.defineProperty(Yo, "SPLINE_CONSTANTS", {
    enumerable: !0,
    get: function () {
      return pm;
    },
  });
  var pm = {
    OPACITY_RENDER_ORDER: 999,
    TRANSITION_END_OFFSET: 0.001,
    DEFAULT_TRANSITION_DURATION: 0.5,
    OPACITY_TRANSPARENCY_THRESHOLD: 0.01,
    DEFAULT_TRANSMISSION_IOR: 1.3,
    DEFAULT_TRANSMISSION_THICKNESS: 10,
    MIN_ZOOM_VALUE: 1e-4,
  };
});
var Ut = O((Xo) => {
  "use strict";
  Object.defineProperty(Xo, "__esModule", { value: !0 });
  function hm(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  hm(Xo, {
    getAppZoom: function () {
      return mm;
    },
    setAppZoom: function () {
      return ym;
    },
  });
  var gm = at(),
    mm = (n) => {
      let e = n._camera;
      return e._cameraType === "OrthographicCamera"
        ? e.orthoCamera.zoom
        : e.perspCamera.zoom;
    },
    ym = (n, e) => {
      let t = e > 0 ? e : gm.SPLINE_CONSTANTS.MIN_ZOOM_VALUE;
      n.setZoom?.(t);
    };
});
var Zo = O((Qo) => {
  "use strict";
  Object.defineProperty(Qo, "__esModule", { value: !0 });
  Object.defineProperty(Qo, "createCleanupFunction", {
    enumerable: !0,
    get: function () {
      return vm;
    },
  });
  var Tm = Ut(),
    $t = Oe(),
    vm = (n, e, t, r, o, s) => () => {
      if (!(!n || !t)) {
        if (
          (s && (n.state = void 0),
          Object.assign(n.position, t.position),
          Object.assign(n.rotation, {
            x: t.rotation.x,
            y: t.rotation.y,
            z: t.rotation.z,
          }),
          Object.assign(n.scale, t.scale),
          t.color && (n.color = t.color),
          r.spline?.intensity &&
            typeof r.spline.intensity == "object" &&
            t.intensity !== void 0 &&
            (0, $t.hasIntensity)(n) &&
            (n.intensity = t.intensity),
          r.spline?.zoom && typeof r.spline.zoom == "object")
        ) {
          let i = e.spline;
          typeof i?.setZoom == "function" && (0, Tm.setAppZoom)(i, o ?? 1);
        }
        if (t.materials) {
          let i = n.material,
            a = Array.isArray(i) ? i : i ? [i] : [];
          (0, $t.hasRenderOrder)(n) && (n.renderOrder = t.renderOrder ?? 0);
          let c = Math.min(a.length, t.materials.length);
          for (let l = 0; l < c; l++) {
            let u = a[l],
              d = t.materials[l];
            if (!u || !d) continue;
            (u.transparent = d.transparent),
              (u.depthWrite = d.depthWrite),
              d.alpha !== void 0 && (u.alpha = d.alpha);
            let f = u.layers ?? [];
            for (let p = 0; p < f.length; p++) {
              let g = f[p],
                h = d.layers[p];
              !g ||
                !h ||
                ((g.visible = h.visible),
                h.alpha !== void 0 && (g.alpha = h.alpha),
                h.alphaOverride !== void 0 &&
                  (g.alphaOverride = h.alphaOverride),
                h.ior !== void 0 && (g.ior = h.ior),
                h.thickness !== void 0 && (g.thickness = h.thickness));
            }
          }
        }
        (0, $t.hasMatrixUpdate)(n) &&
          (n.updateMatrix(), n.updateMatrixWorld(!0)),
          (0, $t.hasBBoxUpdate)(n) &&
            ((n.singleBBoxNeedsUpdate = !0), (n.recursiveBBoxNeedsUpdate = !0)),
          e.spline.requestRender();
      }
    };
});
var Pc = O((Jo) => {
  "use strict";
  Object.defineProperty(Jo, "__esModule", { value: !0 });
  function bm(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  bm(Jo, {
    warnNoObjectId: function () {
      return Em;
    },
    warnNoObjectsFound: function () {
      return wm;
    },
    warnObjectNotFound: function () {
      return Sm;
    },
  });
  var Em = () => {},
    Sm = (n) => {},
    wm = (n) => {};
});
var kc = O((es) => {
  "use strict";
  Object.defineProperty(es, "__esModule", { value: !0 });
  Object.defineProperty(es, "animateStateTransitions", {
    enumerable: !0,
    get: function () {
      return Am;
    },
  });
  var xc = at(),
    Om = Zo(),
    Lc = Oe(),
    Am = (n, e, t, r, o, s, i, a, c, l) => {
      let u = [];
      n.forEach((f) => {
        if (!f.transition) {
          u.push(null);
          return;
        }
        let p = c.duration ?? xc.SPLINE_CONSTANTS.DEFAULT_TRANSITION_DURATION,
          g = f.transition({
            from:
              e.stateName?.from && (0, Lc.checkTt)(a, "from")
                ? e.stateName.from
                : void 0,
            to:
              e.stateName?.to && (0, Lc.checkTt)(a, "to")
                ? e.stateName.to
                : null,
            autoPlay: !1,
            duration: p,
            delay: 0,
          });
        u.push(g);
        let h = { time: 0 };
        i.fromTo(
          h,
          { time: 0 },
          {
            ...c,
            time: p - xc.SPLINE_CONSTANTS.TRANSITION_END_OFFSET,
            onUpdate: () => {
              g.seek(h.time);
            },
          },
          l || 0
        );
      });
      let d = n.map((f, p) =>
        (0, Om.createCleanupFunction)(f, t, r[p], o, s, u[p])
      );
      return () => d.forEach((f) => f?.());
    };
});
var Fc = O((ts) => {
  "use strict";
  Object.defineProperty(ts, "__esModule", { value: !0 });
  function _m(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  _m(ts, {
    animateColor: function () {
      return Cm;
    },
    animateIntensity: function () {
      return Rm;
    },
    animateZoom: function () {
      return Mm;
    },
  });
  var Nc = Ut(),
    Im = Wo(),
    Ae = Oe(),
    Rm = (n, e, t, r, o, s) => {
      let i = e.intensity;
      if (!i || typeof i != "object") return;
      let a = n.intensity ?? 0,
        c = i.from && (0, Ae.checkTt)(r, "from") ? i.from : a,
        l = i.to && (0, Ae.checkTt)(r, "to") ? i.to : a,
        u = { v: c };
      t.fromTo(
        u,
        { v: c },
        {
          ...o,
          v: l,
          onUpdate: () => {
            (0, Ae.hasIntensity)(n) && (n.intensity = u.v);
          },
        },
        s || 0
      );
    },
    Mm = (n, e, t, r, o, s) => {
      let i = e.zoom;
      if (!i || typeof i != "object" || typeof n.spline?.setZoom != "function")
        return;
      let a = (0, Nc.getAppZoom)(n.spline),
        c = i.from && (0, Ae.checkTt)(r, "from") ? i.from : a,
        l = i.to && (0, Ae.checkTt)(r, "to") ? i.to : a,
        u = { v: c };
      t.fromTo(
        u,
        { v: c },
        {
          ...o,
          v: l,
          onUpdate: () => {
            (0, Nc.setAppZoom)(n.spline, u.v);
          },
        },
        s || 0
      );
    },
    Cm = (n, e, t, r, o, s, i, a) => {
      let c = e.color;
      if (!c || typeof c != "object" || (!c.from && !c.to)) return;
      let l = i.spline._scene.entityByUuid[a]?.color,
        u = (0, Im.colorDataToCss)(l ?? { r: 255, g: 255, b: 255 }),
        d = c.from && (0, Ae.checkTt)(r, "from") ? c.from : u,
        f = c.to && (0, Ae.checkTt)(r, "to") ? c.to : u,
        p = window.gsap.utils.interpolate(d, f),
        g = { t: 0 };
      t.fromTo(
        g,
        { t: 0 },
        {
          ...o,
          t: 1,
          onUpdate: function () {
            n.color = p(g.t);
          },
        },
        s || 0
      );
    };
});
var Vc = O((ns) => {
  "use strict";
  Object.defineProperty(ns, "__esModule", { value: !0 });
  function Pm(n, e) {
    for (var t in e) Object.defineProperty(n, t, { enumerable: !0, get: e[t] });
  }
  Pm(ns, {
    createPropertyObject: function () {
      return Dc;
    },
    createTransformTargets: function () {
      return xm;
    },
  });
  var Dc = (n, e, t) => {
      let r = {},
        o = t[e];
      return (
        ["X", "Y", "Z"].forEach((s) => {
          let i = `${e}${s}`,
            a = n[i],
            c = s.toLowerCase(),
            l = o[c];
          a &&
            typeof a == "object" &&
            (r[c] = { from: a.from ?? l, to: a.to ?? l });
        }),
        { props: r }
      );
    },
    xm = (n, e) => {
      let t = ["position", "rotation", "scale"],
        r = [];
      return (
        t.forEach((o) => {
          let { props: s } = Dc(e, o, n);
          Object.keys(s).length > 0 && r.push({ object: n[o], props: s });
        }),
        r
      );
    };
});
var Bc = O((os) => {
  "use strict";
  Object.defineProperty(os, "__esModule", { value: !0 });
  Object.defineProperty(os, "fadeObject", {
    enumerable: !0,
    get: function () {
      return Dm;
    },
  });
  var qt = at(),
    rs = Oe(),
    Lm = (n, e, t, r, o, s) => {
      r.fromTo(n, { alpha: e }, { ...o, alpha: t }, s);
    },
    km = (n, e, t, r, o, s) => {
      let i = n.ior ?? qt.SPLINE_CONSTANTS.DEFAULT_TRANSMISSION_IOR,
        a = n.thickness ?? qt.SPLINE_CONSTANTS.DEFAULT_TRANSMISSION_THICKNESS;
      r.fromTo(
        n,
        { alpha: e, ior: i, thickness: a },
        {
          ...o,
          alpha: 1 - t,
          ior: window.gsap.utils.interpolate(i, 1, 1 - t),
          thickness: window.gsap.utils.interpolate(a, 0, 1 - t),
          onUpdate: () => {
            n.visible =
              n.alpha > qt.SPLINE_CONSTANTS.OPACITY_TRANSPARENCY_THRESHOLD;
          },
        },
        s
      );
    },
    Nm = (n, e, t, r, o, s) => {
      n.alphaOverride !== void 0 &&
        r.fromTo(n, { alphaOverride: e }, { ...o, alphaOverride: t }, s);
    },
    Fm = (n, e, t, r, o, s) => {
      if (!n.visible) return;
      let i = n.type;
      i === "color" || i === "depth" || i === "outline"
        ? Lm(n, e, t, r, o, s)
        : i === "transmission"
        ? km(n, e, t, r, o, s)
        : i === "light" && Nm(n, e, t, r, o, s);
    },
    Dm = (n, e, t, r, o, s) => {
      if (!n) return;
      let i = n.material,
        a = i?.layers;
      if (a) {
        (i.transparent = !0),
          (0, rs.hasRenderOrder)(n) &&
            (n.renderOrder = qt.SPLINE_CONSTANTS.OPACITY_RENDER_ORDER);
        for (let c of a) {
          let l = c.type === "light" ? c.alphaOverride ?? 1 : c.alpha ?? 1,
            u = e.from !== void 0 && (0, rs.checkTt)(r, "from") ? e.from : l,
            d = e.to !== void 0 && (0, rs.checkTt)(r, "to") ? e.to : l;
          Fm(c, u, d, t, o, s);
        }
      }
    };
});
var Gc = O((as) => {
  "use strict";
  Object.defineProperty(as, "__esModule", { value: !0 });
  Object.defineProperty(as, "setupAnimation", {
    enumerable: !0,
    get: function () {
      return qm;
    },
  });
  var Vm = Cc(),
    Bm = Zo(),
    jm = Ut(),
    ss = Pc(),
    Gm = kc(),
    is = Fc(),
    Um = Vc(),
    $m = Bc(),
    Ht = Oe(),
    jc = at(),
    qm = (n, e, t, r, o, s) => {
      t.ease || (t = { ...t, ease: "none" });
      let { force3D: i, ...a } = t;
      if (((t = { ...a }), !n.spline?.findObjectById)) return;
      let c = e.spline,
        l = (e.objectId || "").split(",").filter(Boolean);
      if (l.length === 0) {
        (0, ss.warnNoObjectId)();
        return;
      }
      let u = l.flatMap((h) => {
        let y = n.spline.findObjectById?.(h);
        return y || ((0, ss.warnObjectNotFound)(h), []);
      });
      if (u.length === 0) {
        (0, ss.warnNoObjectsFound)(l);
        return;
      }
      let d = u.map((h) => (0, Vm.storeOriginalState)(h, n, l[0] ?? "")),
        f = (0, jm.getAppZoom)(n.spline);
      if (
        e.animatingState &&
        c?.stateName &&
        (c.stateName.from || c.stateName.to)
      )
        return (0, Gm.animateStateTransitions)(u, c, n, d, e, f, r, o, t, s);
      if (!c) return;
      let p = Object.keys(c);
      if (p.length === 0 || (p.length === 1 && p[0] === "stateName")) return;
      u.forEach((h) => {
        (0, is.animateIntensity)(h, c, r, o, t, s),
          (0, is.animateZoom)(n, c, r, o, t, s),
          (0, is.animateColor)(h, c, r, o, t, s, n, l[0] ?? "");
        let y = c.opacity && typeof c.opacity == "object" ? c.opacity : void 0;
        if (y !== void 0) {
          let b = {
              from: y.from !== void 0 ? y.from / 100 : void 0,
              to: y.to !== void 0 ? y.to / 100 : void 0,
            },
            m =
              t.immediateRender !== !1 &&
              b.from !== void 0 &&
              (0, Ht.checkTt)(o, "from")
                ? b.from
                : void 0;
          if (((0, $m.fadeObject)(h, b, r, o, t, s), m !== void 0)) {
            let E = h.material,
              v = Array.isArray(E) ? E : E ? [E] : [];
            for (let T of v)
              (T.transparent = !0),
                (T.depthWrite =
                  m > jc.SPLINE_CONSTANTS.OPACITY_TRANSPARENCY_THRESHOLD);
            (0, Ht.hasRenderOrder)(h) &&
              (h.renderOrder = jc.SPLINE_CONSTANTS.OPACITY_RENDER_ORDER);
          }
        }
        (0, Um.createTransformTargets)(h, c).forEach(
          ({ object: b, props: m }) => {
            if (Object.keys(m).length === 0) return;
            let E = {},
              v = {};
            Object.keys(m).forEach((T) => {
              let S = m[T];
              S &&
                typeof S == "object" &&
                ((E[T] =
                  (0, Ht.checkTt)(o, "from") && S.from ? S.from : b[T] ?? 0),
                (v[T] = (0, Ht.checkTt)(o, "to") && S.to ? S.to : b[T] ?? 0));
            }),
              !(Object.keys(E).length === 0 && Object.keys(v).length === 0) &&
                r.fromTo(b, E, { ...t, ...v }, s || 0);
          }
        );
      });
      let g = u.map((h, y) => (0, Bm.createCleanupFunction)(h, n, d[y], e, f));
      return () => g.forEach((h) => h?.());
    };
});
var qc = O((cs) => {
  "use strict";
  Object.defineProperty(cs, "__esModule", { value: !0 });
  Object.defineProperty(cs, "buildSplineAction", {
    enumerable: !0,
    get: function () {
      return Ym;
    },
  });
  var Uc = Gc(),
    zt = je(),
    Hm = new Set(["color", "stateName"]),
    zm = new Set(["rotationX", "rotationY", "rotationZ"]),
    $c = Math.PI / 180;
  function Wm(n, e) {
    if (!n.spline) return n;
    let t = n.spline,
      r = {},
      o = !1;
    for (let [s, i] of Object.entries(t)) {
      if (!i || typeof i != "object") {
        r[s] = i;
        continue;
      }
      let a = i;
      if (Hm.has(s)) {
        let c = a.from !== void 0 ? (0, zt.resolveToString)(a.from, e) : void 0,
          l = a.to !== void 0 ? (0, zt.resolveToString)(a.to, e) : void 0;
        (c !== a.from || l !== a.to) && (o = !0), (r[s] = { from: c, to: l });
      } else {
        let c = a.from !== void 0 ? (0, zt.resolveToNumber)(a.from, e) : void 0,
          l = a.to !== void 0 ? (0, zt.resolveToNumber)(a.to, e) : void 0,
          u = c !== a.from,
          d = l !== a.to;
        (u || d) && (o = !0),
          zm.has(s)
            ? (r[s] = {
                from: c !== void 0 && u ? c * $c : c,
                to: l !== void 0 && d ? l * $c : l,
              })
            : (r[s] = { from: c, to: l });
      }
    }
    return o ? { ...n, spline: r } : n;
  }
  function Km(n, e, t, r, o, s, i) {
    let a = e.getInstance(n);
    if (a) return (0, Uc.setupAnimation)(a, t, r, o, s, i);
    let c,
      l = () => {
        let u = e.getInstance(n);
        u && (c = (0, Uc.setupAnimation)(u, t, r, o, s, i)),
          n.removeEventListener("w-spline-load", l);
      };
    return (
      n.addEventListener("w-spline-load", l),
      () => {
        n.removeEventListener("w-spline-load", l), c?.();
      }
    );
  }
  function Ym(n) {
    n.addAction("spline", {
      createCustomTween: (e, t, r, o, s, i) => {
        let a = t.tt ?? 0;
        if (!s.length || !window.Webflow || !r.objectId) return;
        let c = window.Webflow.require?.("spline");
        if (!c) return;
        let l = [];
        for (let u of s) {
          let d = Wm(r, u),
            f = Km(u, c, d, o, e, a, i);
          f && l.push(f);
        }
        if (l.length !== 0)
          return () => {
            for (let u of l) u?.();
          };
      },
    });
  }
});
var us = O((ls) => {
  "use strict";
  Object.defineProperty(ls, "__esModule", { value: !0 });
  Object.defineProperty(ls, "clearInlineCustomProperties", {
    enumerable: !0,
    get: function () {
      return Xm;
    },
  });
  function Xm(n, e) {
    let t = n.length,
      r = e.length,
      o = new Array(t);
    for (let s = 0; s < t; s++) {
      let i = n[s].style,
        a = new Array(r);
      for (let c = 0; c < r; c++) {
        let l = e[c];
        (a[c] = i.getPropertyValue(l)), i.removeProperty(l);
      }
      o[s] = a;
    }
    return () => {
      for (let s = 0; s < t; s++) {
        let i = n[s].style,
          a = o[s];
        for (let c = 0; c < r; c++) {
          let l = a[c];
          l ? i.setProperty(e[c], l) : i.removeProperty(e[c]);
        }
      }
    };
  }
});
var Qc = O((ds) => {
  "use strict";
  Object.defineProperty(ds, "__esModule", { value: !0 });
  Object.defineProperty(ds, "buildVariableAction", {
    enumerable: !0,
    get: function () {
      return Zm;
    },
  });
  var fs = K(),
    Qm = us();
  function Zm(n) {
    n.addAction("variable", {
      createCustomTween: (e, t, r, o, s, i) => {
        let a = r.variable;
        if (!a) return;
        let c = Object.keys(a),
          l = c.length;
        if (l === 0) return;
        let u = (t.targets?.length ?? 0) > 0;
        if (u && s.length === 0) return;
        let d = u ? Array.from(new Set(s)) : Jm(c),
          f = d.length,
          p = (0, Qm.clearInlineCustomProperties)(d, c),
          g = t.tt ?? fs.TweenType.To,
          h = i || 0,
          { force3D: y, ...w } = o,
          b = c.some((E) => a[E].startsWith("var(")),
          m = (E) => {
            let v = {};
            for (let T = 0; T < l; T++) {
              let S = c[T],
                _ = a[S];
              v[S] = Wc(
                (E &&
                  _.startsWith("var(") &&
                  E.getPropertyValue(_.slice(4, -1)).trim()) ||
                  _
              );
            }
            return v;
          };
        if (u)
          for (let E = 0; E < f; E++) {
            let v = d[E],
              T = m(b ? getComputedStyle(v) : null);
            Hc(e, g, v, { ...T, ...w }, h, c);
          }
        else {
          let v = {
            ...m(b ? getComputedStyle(document.documentElement) : null),
            ...w,
          };
          for (let T = 0; T < f; T++) Hc(e, g, d[T], v, h, c);
        }
        return p;
      },
    });
  }
  function Jm(n) {
    let e = [document.documentElement];
    if (n.length === 0) return e;
    let t = ty(n) ?? ny(n);
    for (let r = 0; r < t.length; r++) e.push(t[r]);
    return e;
  }
  function Wc(n) {
    return n.replace(/(^|[^\d.])\.(\d)/g, "$10.$2");
  }
  function ey(n, e) {
    let t = getComputedStyle(n),
      r = null;
    for (let o = 0; o < e.length; o++) {
      let s = e[o],
        i = t.getPropertyValue(s).trim(),
        a = Wc(i);
      a !== i && ((r ??= {})[s] = a);
    }
    return r;
  }
  function Hc(n, e, t, r, o, s) {
    e === fs.TweenType.From
      ? n.from(t, r, o)
      : e === fs.TweenType.Set
      ? n.set(t, r, o)
      : (n.add(() => {
          let i = ey(t, s);
          i && window.gsap.set(t, i);
        }, o),
        n.to(t, r, o));
  }
  function ty(n) {
    let e = new Set([document.documentElement]),
      t = [],
      r = new Map();
    try {
      let o = document.styleSheets;
      for (let s = 0; s < o.length; s++) Kc(o[s].cssRules, n, t, e, r);
      return t;
    } catch {
      return null;
    }
  }
  function Kc(n, e, t, r, o) {
    for (let s = 0; s < n.length; s++) {
      let i = n[s];
      if (i instanceof CSSMediaRule) {
        let c = i.conditionText,
          l = o.get(c);
        l === void 0 && ((l = matchMedia(c).matches), o.set(c, l)),
          l && Kc(i.cssRules, e, t, r, o);
        continue;
      }
      if (!(i instanceof CSSStyleRule)) continue;
      let a = i.style;
      for (let c = 0; c < e.length; c++)
        if (a.getPropertyValue(e[c])) {
          try {
            let l = document.querySelectorAll(i.selectorText);
            for (let u = 0; u < l.length; u++) {
              let d = l[u];
              r.has(d) || (r.add(d), t.push(d));
            }
          } catch {}
          break;
        }
    }
  }
  var Yc = "__ix3__";
  function ny(n) {
    let e = document.documentElement,
      t = document.body,
      r = [],
      o = n.length,
      s = [],
      i = [];
    Xc(e, n, o, s, i), zc(t, n, o, r, s, i);
    let a = document.createTreeWalker(t, NodeFilter.SHOW_ELEMENT),
      c;
    for (; (c = a.nextNode()); ) zc(c, n, o, r, s, i);
    for (let l = 0; l < s.length; l++) {
      let u = s[l].style,
        d = i[l];
      for (let f = 0; f < o; f++) {
        let p = d[f];
        p ? u.setProperty(n[f], p) : u.removeProperty(n[f]);
      }
    }
    return r;
  }
  function Xc(n, e, t, r, o) {
    let s = n.style,
      i = new Array(t);
    for (let a = 0; a < t; a++) {
      let c = e[a];
      (i[a] = s.getPropertyValue(c)), s.setProperty(c, Yc);
    }
    r.push(n), o.push(i);
  }
  function zc(n, e, t, r, o, s) {
    let i = getComputedStyle(n);
    for (let a = 0; a < t; a++)
      if (i.getPropertyValue(e[a]) !== Yc) {
        r.push(n), Xc(n, e, t, o, s);
        return;
      }
  }
});
var Zc = O((ps) => {
  "use strict";
  Object.defineProperty(ps, "__esModule", { value: !0 });
  Object.defineProperty(ps, "buildCustomPropertyAction", {
    enumerable: !0,
    get: function () {
      return sy;
    },
  });
  var Ge = K(),
    ry = _o(),
    oy = us();
  function sy(n) {
    n.addAction("custom-property", {
      createCustomTween: (e, t, r, o, s, i, a) => {
        let c = Object.keys(r);
        if (c.length === 0 || s.length === 0) return;
        let l = Array.from(new Set(s)),
          u = c.filter(iy),
          d = u.length > 0 ? (0, oy.clearInlineCustomProperties)(l, u) : void 0,
          f = (0, ry.createStyleTweenConfig)(r, l),
          p = t.tt ?? Ge.TweenType.To,
          g = Object.keys(f.from).length > 0,
          h = Object.keys(f.to).length > 0;
        if (
          p === Ge.TweenType.From
            ? !g
            : p === Ge.TweenType.FromTo
            ? !g && !h
            : !h
        ) {
          d?.();
          return;
        }
        a?.flagVolatileValues?.(f);
        let y = u.length === c.length ? ay(o) : { ...o };
        return (
          p === Ge.TweenType.From
            ? e.from(l, { ...y, ...f.from }, i)
            : p === Ge.TweenType.FromTo
            ? e.fromTo(l, { ...f.from }, { ...y, ...f.to }, i)
            : p === Ge.TweenType.Set
            ? e.set(l, { ...y, ...f.to }, i)
            : e.to(l, { ...y, ...f.to }, i),
          d
        );
      },
    });
  }
  function iy(n) {
    return n.charCodeAt(0) === 45 && n.charCodeAt(1) === 45;
  }
  function ay(n) {
    let { force3D: e, ...t } = n;
    return t;
  }
});
var tl = O((hs) => {
  "use strict";
  Object.defineProperty(hs, "__esModule", { value: !0 });
  Object.defineProperty(hs, "plugin", {
    enumerable: !0,
    get: function () {
      return my;
    },
  });
  var Jc = Ya(),
    cy = _o(),
    ly = fc(),
    el = Mc(),
    uy = qc(),
    fy = Qc(),
    dy = Zc(),
    py = to(),
    hy = K(),
    gy = te(),
    ne = new hy.RuntimeBuilder(gy.CORE_PLUGIN_INFO);
  (0, Jc.build)(ne);
  (0, Jc.buildTriggerContracts)(ne);
  (0, cy.build)(ne);
  (0, ly.buildLottieAction)(ne);
  (0, el.buildRiveAction)(ne);
  (0, el.buildAnimateRiveAction)(ne);
  (0, uy.buildSplineAction)(ne);
  (0, fy.buildVariableAction)(ne);
  (0, dy.buildCustomPropertyAction)(ne);
  (0, py.build)(ne);
  var my = ne.buildRuntime();
});
var nl = O((gs) => {
  "use strict";
  Object.defineProperty(gs, "__esModule", { value: !0 });
  Object.defineProperty(gs, "plugin", {
    enumerable: !0,
    get: function () {
      return yy.plugin;
    },
  });
  var yy = tl();
});
var rl = vs(Ai()),
  ol = vs(nl());
async function Ty() {
  try {
    let n = await rl.IX3.init({ doc: document, win: window });
    return (
      await n.registerPlugin(ol.plugin),
      { register: (e, t) => n.register(e, t), destroy: () => n.destroy() }
    );
  } catch (n) {
    throw (console.error("[Devlink IX3] Engine initialization failed:", n), n);
  }
}
var uv = { createIX3Engine: Ty };
export { Ty as createIX3Engine, uv as default };
