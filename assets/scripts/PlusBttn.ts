import { _decorator, Button, Component } from "cc";
const { ccclass } = _decorator;

@ccclass("PlusBttn")
export class PlusBttn extends Component {
  private _bttn: Button;

  onLoad() {
    this._bttn = this.getComponent(Button);
  }
  public setEnabled(enabled: boolean) {
    this._bttn.interactable = enabled;
  }
}
