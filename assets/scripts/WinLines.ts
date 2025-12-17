import { _decorator, Color, Component, Label, Node } from "cc";
import { WinLine } from "./MockApi";
import { WIN_LINE_COLORS } from "./Main";

const { ccclass, property } = _decorator;
@ccclass("WinLines")
export class WinLines extends Component {
  public updateWonLaneLabels(winLines: WinLine[]) {
    this.node.children.forEach((child) => {
      if (child.name.includes("Won lane")) {
        child.destroy();
      }
    });

    for (const line of winLines) {
      const labelNode = new Node("Won lane");
      const label = labelNode.addComponent(Label);
      label.string = `Line ${line.lineNumber} won ${line.winAmount}`;
      label.color = WIN_LINE_COLORS[line.lineNumber] || new Color(255, 255, 255);
      label.fontSize = 24;
      label.lineHeight = label.fontSize;
      label.overflow = Label.Overflow.RESIZE_HEIGHT;
      label.enableOutline = true;
      label.enableShadow = true;
      label.isBold = true;
      this.node.addChild(labelNode);
    }
  }
}
