import { _decorator, Component, Color, Node, Label } from "cc";
import { MockApi, InitData, PlayData } from "./MockApi";

import { UIController } from "./UIController";
import { WinEffectController } from "./WinEffectController";
import { PlayButton } from "./PlayButton";
import { ReelController } from "./ReelController";

import { MinusBttn } from "./MinusBttn";
import { PlusBttn } from "./PlusBttn";
import { WinLines } from "./WinLines";

const { ccclass } = _decorator;

export const WIN_LINE_COLORS: Record<number, Color> = {
  1: new Color("#FF0000"),
  2: new Color("#00C800"),
  3: new Color("#0078FF"),
  4: new Color("#FFA500"),
  5: new Color("#C800C8"),
  6: new Color("#00C8C8"),
  7: new Color("#FFD700"),
  8: new Color("#8000FF"),
  9: new Color("#FF69B4"),
  10: new Color("#00FF7F"),
  11: new Color("#4682B4"),
  12: new Color("#FF4500"),
};

@ccclass("Main")
export class Main extends Component {
  private POSSIBLE_BETS: number[] = [0.1, 0.15, 0.2, 0.5, 1, 2, 5, 10, 15, 20, 25];
  private _betIndex: number = 0;
  private isLoading = false;
  private balance = 0;
  private bet = 0;

  private playButton: PlayButton;
  private reelController: ReelController;
  private uiController: UIController;
  private winEffectController: WinEffectController;
  private plusBttn: PlusBttn;
  private minusBttn: MinusBttn;
  private noBalanceLabel: Node;
  private winLines: WinLines;

  onLoad() {
    this.playButton = this.node.getChildByName("PlayButton").getComponent(PlayButton);
    this.reelController = this.node.getChildByName("reelsGrid").getComponent(ReelController);
    this.winEffectController = this.node.getChildByName("reelsGrid").getComponent(WinEffectController);
    this.uiController = this.node.getChildByName("Stats").getComponent(UIController);
    this.plusBttn = this.node.getChildByName("PlusBttn").getComponent(PlusBttn);
    this.minusBttn = this.node.getChildByName("MinusBttn").getComponent(MinusBttn);
    this.winLines = this.node.getChildByName("WinLines").getComponent(WinLines);
    this.noBalanceLabel = this.node.getChildByName("NoBalance");
    this.noBalanceLabel.active = false;

    MockApi.onInitData(this.handleInitResponse.bind(this));
    MockApi.onPlayResponse(this.handlePlayResponse.bind(this));
    MockApi.init();
  }

  async onPlayPressed() {
    if (this.isLoading) return;
    this.isLoading = true;

    this.playButton.setEnabled(false);
    this.plusBttn.setEnabled(false);
    this.minusBttn.setEnabled(false);
    this.winEffectController.clearReelsBorders();
    this.winLines.updateWonLaneLabels([]);
    this.uiController.updateWonPerRoundLabel(0);

    this.reelController.startSpin();
    MockApi.play();
  }

  async onBetIncrease() {
    if (this.isLoading) {
      return;
    }

    this._betIndex < this.POSSIBLE_BETS.length - 1 ? this._betIndex++ : this.POSSIBLE_BETS.length - 1;

    this.bet = this.POSSIBLE_BETS[this._betIndex];
    this.uiController.updateBetAmountLabel(this.bet);
  }

  async onBetDecrease() {
    if (this.isLoading) {
      return;
    }

    this._betIndex > 0 ? this._betIndex-- : 0;

    this.bet = this.POSSIBLE_BETS[this._betIndex];
    this.uiController.updateBetAmountLabel(this.bet);
  }

  handleInitResponse(data: InitData) {
    console.log("Init received:", data);
    this.balance = data.balance;
    this.bet = data.defaultBet;

    this._betIndex = this.POSSIBLE_BETS.indexOf(this.bet);

    this.uiController.updateBalanceLabel(this.balance);
    this.reelController.applyGridImages(data.defaultReels);
    this.uiController.updateBetAmountLabel(data.defaultBet);
  }

  async handlePlayResponse(data: PlayData) {
    console.log("Play received:", data);
    await this.reelController.stopSpin(data.reels);

    this.balance -= this.bet;
    this.balance += data.totalWin;

    this.uiController.updateBalanceLabel(this.balance);
    this.uiController.updateWonPerRoundLabel(data.totalWin);
    this.winLines.updateWonLaneLabels(data.winLines);

    for (const line of data.winLines) {
      const color = WIN_LINE_COLORS[line.lineNumber] ?? new Color(255, 255, 255);
      await this.winEffectController.drawWinningReelsBordersAndAnimate(line.winIndexes, color, line.lineNumber);
    }

    this.isLoading = false;
    if (this.balance === 0) {
      this.playButton.hide();
      this.noBalanceLabel.active = true;
    } else {
      this.playButton.setEnabled(true);
      this.plusBttn.setEnabled(true);
      this.minusBttn.setEnabled(true);
    }
  }
}
