System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Color, Component, Label, Node, WIN_LINE_COLORS, _dec, _class, _crd, ccclass, property, WinLines;

  function _reportPossibleCrUseOfWinLine(extras) {
    _reporterNs.report("WinLine", "./MockApi", _context.meta, extras);
  }

  function _reportPossibleCrUseOfWIN_LINE_COLORS(extras) {
    _reporterNs.report("WIN_LINE_COLORS", "./Main", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Color = _cc.Color;
      Component = _cc.Component;
      Label = _cc.Label;
      Node = _cc.Node;
    }, function (_unresolved_2) {
      WIN_LINE_COLORS = _unresolved_2.WIN_LINE_COLORS;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "03f56oyGQBM1qIBJnMk4Vcq", "WinLines", undefined);

      __checkObsolete__(['_decorator', 'Color', 'Component', 'Label', 'Node']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("WinLines", WinLines = (_dec = ccclass("WinLines"), _dec(_class = class WinLines extends Component {
        updateWonLaneLabels(winLines) {
          this.node.children.forEach(child => {
            if (child.name.includes("Won lane")) {
              child.destroy();
            }
          });

          for (const line of winLines) {
            const labelNode = new Node("Won lane");
            const label = labelNode.addComponent(Label);
            label.string = `Line ${line.lineNumber} won ${line.winAmount}`;
            label.color = (_crd && WIN_LINE_COLORS === void 0 ? (_reportPossibleCrUseOfWIN_LINE_COLORS({
              error: Error()
            }), WIN_LINE_COLORS) : WIN_LINE_COLORS)[line.lineNumber] || new Color(255, 255, 255);
            label.fontSize = 24;
            label.lineHeight = label.fontSize;
            label.overflow = Label.Overflow.RESIZE_HEIGHT;
            label.enableOutline = true;
            label.enableShadow = true;
            label.isBold = true;
            this.node.addChild(labelNode);
          }
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=29fbe5986185cf6f063e5106a350963980727255.js.map