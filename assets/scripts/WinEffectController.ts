import { _decorator, Component, Graphics, Animation, UITransform, Color } from "cc";
const { ccclass } = _decorator;

@ccclass("WinEffectController")
export class WinEffectController extends Component {
  public async drawWinningReelsBordersAndAnimate(winIndexes: number[], color: Color, lineNumber: number) {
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
        await new Promise<void>((resolve) => {
          anim.once(Animation.EventType.FINISHED, () => resolve());
        });
      }
    }
  }

  public clearReelsBorders() {
    this.node.children.forEach((colNode) => {
      colNode.children.forEach((reelNode) => {
        const graphicsNode = reelNode.getChildByName("Graphics");
        const ctx = graphicsNode.getComponent(Graphics);
        ctx.clear();
      });
    });
  }
}
