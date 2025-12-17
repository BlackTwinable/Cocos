import { _decorator, Button, Component, Node } from "cc";
const { ccclass } = _decorator;

@ccclass("MinusBttn")
export class MinusBttn extends Component {
  private _bttn: Button;

  onLoad() {
    this._bttn = this.getComponent(Button);
  }
  public setEnabled(enabled: boolean) {
    this._bttn.interactable = enabled;
  }
}
