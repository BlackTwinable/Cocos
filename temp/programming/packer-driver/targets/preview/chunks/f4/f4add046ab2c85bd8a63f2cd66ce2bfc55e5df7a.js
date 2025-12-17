System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Graphics, Animation, UITransform, _dec, _class, _crd, ccclass, WinEffectController;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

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
        drawWinningReelsBordersAndAnimate(winIndexes, color, lineNumber) {
          var _this = this;

          return _asyncToGenerator(function* () {
            var _loop = function* _loop() {
              var col = Math.floor(idx / 3);
              var row = idx % 3;

              var colNode = _this.node.getChildByName("Reel_" + col);

              var reelNode = colNode.getChildByName("reel_" + col + "_" + row);
              var graphicsNode = reelNode.getChildByName("Graphics");
              var ctx = graphicsNode.getComponent(Graphics);
              var anim = reelNode.getComponent(Animation);
              var uiTransform = reelNode.getComponent(UITransform);
              var size = uiTransform.contentSize;
              var left = -size.width / 2;
              var bottom = -size.height / 2;
              ctx.strokeColor = color;
              ctx.rect(left + lineNumber, bottom + lineNumber, size.width - lineNumber * 2, size.height - lineNumber * 2);
              ctx.stroke();

              if (anim) {
                anim.play();
                yield new Promise(resolve => {
                  anim.once(Animation.EventType.FINISHED, () => resolve());
                });
              }
            };

            for (var idx of winIndexes) {
              yield* _loop();
            }
          })();
        }

        clearReelsBorders() {
          this.node.children.forEach(colNode => {
            colNode.children.forEach(reelNode => {
              var graphicsNode = reelNode.getChildByName("Graphics");
              var ctx = graphicsNode.getComponent(Graphics);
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