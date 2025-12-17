import { _decorator, Component, Node, Vec3, tween, Sprite, SpriteFrame } from "cc";

const { ccclass, property } = _decorator;

type ReelInfo = {
  symbolHeight: number;
  baseY: number;
  children: Node[];
};

@ccclass("ReelController")
export class ReelController extends Component {
  @property()
  reelSpeed: number = 3000;

  @property()
  stopGapMs: number = 450;

  @property()
  minSpinTime: number = 2000;

  @property([SpriteFrame])
  symbols: SpriteFrame[] = [];

  private spinningReels: Set<Node> = new Set();
  private reelInfos: Map<Node, ReelInfo> = new Map();
  private reels: Node[] = [];
  private spinning = false;
  private spinStartTime: number = 0;

  onLoad() {
    for (const child of this.node.children) {
      this.normalizeReelColumn(child);
      this.reels.push(child);
    }
  }

  public async startSpin() {
    this.spinning = true;
    this.spinStartTime = performance.now();

    for (const reel of this.reels) {
      await this.playLiftUpAnimation(reel);
      this.spinningReels.add(reel);
    }
  }

  public async stopSpin(result: number[][]): Promise<void> {
    if (!this.spinning) return;

    const elapsed = performance.now() - this.spinStartTime;
    if (elapsed < this.minSpinTime) {
      await new Promise((r) => setTimeout(r, this.minSpinTime - elapsed));
    }

    for (let col = 0; col < this.reels.length; col++) {
      const reel = this.reels[col];
      const resultIcons = result[col];
      await this.stopReel(reel, resultIcons);
      await new Promise((r) => setTimeout(r, this.stopGapMs));
    }

    this.spinning = false;
  }

  public applyGridImages(columnGrid: number[][]) {
    this.node.children.forEach((reel, col) => {
      const colData = columnGrid[col];
      this.setReelResultIntoChildren(reel, colData);
    });
  }

  private stopReel(reelNode: Node, resultIcons: number[]): Promise<void> {
    return new Promise((resolve) => {
      this.spinningReels.delete(reelNode);
      const info = this.reelInfos.get(reelNode);
      if (!info) return resolve();

      const sortedChildren = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
      const { symbolHeight, baseY } = info;
      const targetYs = [baseY + symbolHeight, baseY, baseY - symbolHeight];

      sortedChildren.forEach((c, i) => {
        const icon = resultIcons[i];
        if (this.symbols[icon - 1]) {
          c.getComponent(Sprite)!.spriteFrame = this.symbols[icon - 1];
        }
      });

      let completed = 0;
      sortedChildren.forEach((c, i) => {
        tween(c)
          .to(0.7, { position: new Vec3(c.position.x, targetYs[i], c.position.z) }, { easing: "elasticOut" })
          .call(() => {
            completed++;
            if (completed === sortedChildren.length) {
              const fixedChildren = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
              const col = parseInt(reelNode.name.split("_")[1]);
              fixedChildren.forEach((child, row) => {
                child.name = `reel_${col}_${row}`;
              });
              this.reelInfos.set(reelNode, { symbolHeight, baseY, children: fixedChildren });
              resolve();
            }
          })
          .start();
      });
    });
  }

  update(dt: number) {
    if (this.spinningReels.size === 0) return;

    this.spinningReels.forEach((reelNode) => {
      const info = this.reelInfos.get(reelNode);
      if (!info) return;

      const { symbolHeight, baseY } = info;
      const minAllowed = baseY - symbolHeight;

      for (const child of reelNode.children) {
        let newY = child.position.y - this.reelSpeed * dt;
        if (newY < minAllowed - 1) {
          child.setPosition(
            new Vec3(child.position.x, newY + reelNode.children.length * symbolHeight, child.position.z)
          );
          this.randomizeChildSprite(child);
        } else {
          child.setPosition(new Vec3(child.position.x, newY, child.position.z));
        }
      }
    });
  }

  private playLiftUpAnimation(reelNode: Node): Promise<void> {
    return new Promise((resolve) => {
      const info = this.reelInfos.get(reelNode);
      if (!info) return resolve();

      const { children } = info;

      let completed = 0;
      children.forEach((c, i) => {
        const upPos = c.position.clone();
        upPos.y += 35;

        tween(c)
          .to(0.2, { position: upPos }, { easing: "sineOut" })
          .call(() => {
            completed++;
            if (completed === children.length) {
              resolve();
            }
          })
          .start();
      });
    });
  }

  private randomizeChildSprite(child: Node) {
    const randomIcon = Math.floor(Math.random() * this.symbols.length);
    if (this.symbols[randomIcon]) {
      child.getComponent(Sprite)!.spriteFrame = this.symbols[randomIcon];
    }
  }

  private setReelResultIntoChildren(reelNode: Node, topMidBot: number[]) {
    const ordered = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
    ordered.forEach((child, i) => {
      const icon = topMidBot[i];
      if (this.symbols[icon - 1]) {
        child.getComponent(Sprite)!.spriteFrame = this.symbols[icon - 1];
      }
    });
  }

  private normalizeReelColumn(reelNode: Node) {
    const children = reelNode.children.slice().sort((a, b) => b.position.y - a.position.y);
    const symbolHeight = Math.abs(children[0].position.y - children[1].position.y) || 175;
    const baseY = children[1].position.y;
    const targetYs = [baseY + symbolHeight, baseY, baseY - symbolHeight];
    children.forEach((child, i) => {
      child.setPosition(new Vec3(child.position.x, targetYs[i], child.position.z));
    });

    this.reelInfos.set(reelNode, { symbolHeight, baseY, children });
  }
}
