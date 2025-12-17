System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Button, Component, _dec, _class, _crd, ccclass, MinusBttn;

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

      _cclegacy._RF.push({}, "149b5xDdlFLt5psUG4KP0+A", "MinusBttn", undefined);

      __checkObsolete__(['_decorator', 'Button', 'Component', 'Node']);

      ({
        ccclass
      } = _decorator);

      _export("MinusBttn", MinusBttn = (_dec = ccclass("MinusBttn"), _dec(_class = class MinusBttn extends Component {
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
//# sourceMappingURL=3218258b8e6a56949d5bc4e2615982bae0158af2.js.map