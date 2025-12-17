import { _decorator, Component, Label } from "cc";

const { ccclass } = _decorator;

@ccclass("UIController")
export class UIController extends Component {
  public updateBalanceLabel(balanceAmount: number) {
    this.updateLabel("Balance:", balanceAmount, "Balance");
  }

  public updateBetAmountLabel(betAmount: number) {
    this.updateLabel("Bet amount:", betAmount, "Bet");
  }

  public updateWonPerRoundLabel(wonAmount: number) {
    this.updateLabel("Won this spin:", wonAmount, "Win");
  }

  private updateLabel(text: string, amount: number, labelName: string) {
    const labelNode = this.node.getChildByName(labelName);
    if (!labelNode) return;

    const label = labelNode.getComponent(Label);
    if (!label) return;

    label.string = `${text} ${amount > 0 ? amount : ""}`;
  }
}
