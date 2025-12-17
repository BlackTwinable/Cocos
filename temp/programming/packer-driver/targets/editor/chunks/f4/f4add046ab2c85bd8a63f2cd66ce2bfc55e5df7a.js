System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Graphics, Animation, UITransform, _dec, _class, _crd, ccclass, WinEffectController;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Graphics = _cc.Graphics;
      Animation = _cc.Animation;
      UITransform = _cc.UITransform;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "d08c5BP3FBAE7Qzfw6SJcFg", "WinEffectController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Graphics', 'Animation', 'UITransform', 'Color']);

      ({
        ccclass
      } = _decorator);

      _export("WinEffectController", WinEffectController = (_dec = ccclass("WinEffectController"), _dec(_class = class WinEffectController extends Component {
        async drawWinningReelsBordersAndAnimate(winIndexes, color, lineNumber) {
          for (const idx of winIndexes) {
            const col = Math.floor(idx / 3);
            const row = idx % 3;
            const colNode = this.node.getChildByName(`Reel_${col}`);
            const reelNode = colNode.getChildByName(`reel_${col}_${row}`);
            const graphicsNode = reelNode.getChildByName("Graphics");
            const ctx = graphicsNode.getComponent(Graphics);
            const anim = reelNode.getComponent(Animation);
            const uiTransform = reelNode.getComponent(UITransform);
            const size = uiTransform.contentSize;
            const left = -size.width / 2;
            const bottom = -size.height / 2;
            ctx.strokeColor = color;
            ctx.rect(left + lineNumber, bottom + lineNumber, size.width - lineNumber * 2, size.height - lineNumber * 2);
            ctx.stroke();

            if (anim) {
              anim.play();
              await new Promise(resolve => {
                anim.once(Animation.EventType.FINISHED, () => resolve());
              });
            }
          }
        }

        clearReelsBorders() {
          this.node.children.forEach(colNode => {
            colNode.children.forEach(reelNode => {
              const graphicsNode = reelNode.getChildByName("Graphics");
              const ctx = graphicsNode.getComponent(Graphics);
              ctx.clear();
            });
          });
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=f4add046ab2c85bd8a63f2cd66ce2bfc55e5df7a.js.map