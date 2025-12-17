System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Vec3, tween, Sprite, SpriteFrame, _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _crd, ccclass, property, ReelController;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Vec3 = _cc.Vec3;
      tween = _cc.tween;
      Sprite = _cc.Sprite;
      SpriteFrame = _cc.SpriteFrame;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "be393g+zthPhJOP5H+FKELa", "ReelController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Vec3', 'tween', 'Sprite', 'SpriteFrame']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("ReelController", ReelController = (_dec = ccclass("ReelController"), _dec2 = property(), _dec3 = property(), _dec4 = property(), _dec5 = property([SpriteFrame]), _dec(_class = (_class2 = class ReelController extends Component {
        constructor(...args) {
          super(...args);

          _initializerDefineProperty(this, "reelSpeed", _descriptor, this);

          _initializerDefineProperty(this, "stopGapMs", _descriptor2, this);

          _initializerDefineProperty(this, "minSpinTime", _descriptor3, this);

          _initializerDefineProperty(this, "symbols", _descriptor4, this);

          this.spinningReels = new Set();
          this.reelInfos = new Map();
          this.reels = [];
          this.spinning = false;
          this.spinStartTime = 0;
        }

        onLoad() {
          for (const child of this.node.children) {
            this.normalizeReelColumn(child);
            this.reels.push(child);
          }
        }

        async startSpin() {
          this.spinning = true;
          this.spinStartTime = performance.now();

          for (const reel of this.reels) {
            await this.playLiftUpAnimation(reel);
            this.spinningReels.add(reel);
          }
        }

        async stopSpin(result) {
          if (!this.spinning) return;
          const elapsed = performance.now() - this.spinStartTime;

          if (elapsed < this.minSpinTime) {
            await new Promise(r => setTimeout(r, this.minSpinTime - elapsed));
          }

          for (let col = 0; col < this.reels.length; col++) {
            const reel = this.reels[col];
            const resultIcons = result[col];
            await this.stopReel(reel, resultIcons);
            await new Promise(r => setTimeout(r, this.stopGapMs));
          }

          this.spinning = false;
        }

        applyGridImages(columnGrid) {
          this.node.children.forEach((reel, col) => {
            const colData = columnGrid[col];
            this.setReelResultIntoChildren(reel, colData);
          });
        }

        stopReel(reelNode, resultIcons) {
          return new Promise(resolve => {
            this.spinningReels.delete(reelNode);
            const info = this.reelInfos.get(reelNode);
            if (!info) return resolve();
            const sortedChildren = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
            const {
              symbolHeight,
              baseY
            } = info;
            const targetYs = [baseY + symbolHeight, baseY, baseY - symbolHeight];
            sortedChildren.forEach((c, i) => {
              const icon = resultIcons[i];

              if (this.symbols[icon - 1]) {
                c.getComponent(Sprite).spriteFrame = this.symbols[icon - 1];
              }
            });
            let completed = 0;
            sortedChildren.forEach((c, i) => {
              tween(c).to(0.7, {
                position: new Vec3(c.position.x, targetYs[i], c.position.z)
              }, {
                easing: "elasticOut"
              }).call(() => {
                completed++;

                if (completed === sortedChildren.length) {
                  const fixedChildren = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
                  const col = parseInt(reelNode.name.split("_")[1]);
                  fixedChildren.forEach((child, row) => {
                    child.name = `reel_${col}_${row}`;
                  });
                  this.reelInfos.set(reelNode, {
                    symbolHeight,
                    baseY,
                    children: fixedChildren
                  });
                  resolve();
                }
              }).start();
            });
          });
        }

        update(dt) {
          if (this.spinningReels.size === 0) return;
          this.spinningReels.forEach(reelNode => {
            const info = this.reelInfos.get(reelNode);
            if (!info) return;
            const {
              symbolHeight,
              baseY
            } = info;
            const minAllowed = baseY - symbolHeight;

            for (const child of reelNode.children) {
              let newY = child.position.y - this.reelSpeed * dt;

              if (newY < minAllowed - 1) {
                child.setPosition(new Vec3(child.position.x, newY + reelNode.children.length * symbolHeight, child.position.z));
                this.randomizeChildSprite(child);
              } else {
                child.setPosition(new Vec3(child.position.x, newY, child.position.z));
              }
            }
          });
        }

        playLiftUpAnimation(reelNode) {
          return new Promise(resolve => {
            const info = this.reelInfos.get(reelNode);
            if (!info) return resolve();
            const {
              children
            } = info;
            let completed = 0;
            children.forEach((c, i) => {
              const upPos = c.position.clone();
              upPos.y += 35;
              tween(c).to(0.2, {
                position: upPos
              }, {
                easing: "sineOut"
              }).call(() => {
                completed++;

                if (completed === children.length) {
                  resolve();
                }
              }).start();
            });
          });
        }

        randomizeChildSprite(child) {
          const randomIcon = Math.floor(Math.random() * this.symbols.length);

          if (this.symbols[randomIcon]) {
            child.getComponent(Sprite).spriteFrame = this.symbols[randomIcon];
          }
        }

        setReelResultIntoChildren(reelNode, topMidBot) {
          const ordered = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
          ordered.forEach((child, i) => {
            const icon = topMidBot[i];

            if (this.symbols[icon - 1]) {
              child.getComponent(Sprite).spriteFrame = this.symbols[icon - 1];
            }
          });
        }

        normalizeReelColumn(reelNode) {
          const children = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
          const symbolHeight = Math.abs(children[0].position.y - children[1].position.y) || 175;
          const baseY = children[1].position.y;
          const targetYs = [baseY + symbolHeight, baseY, baseY - symbolHeight];
          children.forEach((child, i) => {
            child.setPosition(new Vec3(child.position.x, targetYs[i], child.position.z));
          });
          this.reelInfos.set(reelNode, {
            symbolHeight,
            baseY,
            children
          });
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "reelSpeed", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 3000;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "stopGapMs", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 450;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "minSpinTime", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 2000;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "symbols", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return [];
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=1c9a01759d05a842841a6e424143e1cb89e4da62.js.map