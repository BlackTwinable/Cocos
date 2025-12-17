System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Button, Component, _dec, _class, _crd, ccclass, PlusBttn;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Button = _cc.Button;
      Component = _cc.Component;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a81dfr7Hg1Hd7/3Twqt9nMg", "PlusBttn", undefined);

      __checkObsolete__(['_decorator', 'Button', 'Component']);

      ({
        ccclass
      } = _decorator);

      _export("PlusBttn", PlusBttn = (_dec = ccclass("PlusBttn"), _dec(_class = class PlusBttn extends Component {
        constructor(...args) {
          super(...args);
          this._bttn = void 0;
        }

        onLoad() {
          this._bttn = this.getComponent(Button);
        }

        setEnabled(enabled) {
          this._bttn.interactable = enabled;
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=5d528b0ad4ba140d0de1f33fd65e4ced1cf2207e.js.map