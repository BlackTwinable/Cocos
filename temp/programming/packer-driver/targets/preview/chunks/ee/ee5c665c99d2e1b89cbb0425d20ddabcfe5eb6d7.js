System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Color, MockApi, UIController, WinEffectController, PlayButton, ReelController, MinusBttn, PlusBttn, WinLines, _dec, _class, _crd, ccclass, WIN_LINE_COLORS, Main;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _reportPossibleCrUseOfMockApi(extras) {
    _reporterNs.report("MockApi", "./MockApi", _context.meta, extras);
  }

  function _reportPossibleCrUseOfInitData(extras) {
    _reporterNs.report("InitData", "./MockApi", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPlayData(extras) {
    _reporterNs.report("PlayData", "./MockApi", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIController(extras) {
    _reporterNs.report("UIController", "./UIController", _context.meta, extras);
  }

  function _reportPossibleCrUseOfWinEffectController(extras) {
    _reporterNs.report("WinEffectController", "./WinEffectController", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPlayButton(extras) {
    _reporterNs.report("PlayButton", "./PlayButton", _context.meta, extras);
  }

  function _reportPossibleCrUseOfReelController(extras) {
    _reporterNs.report("ReelController", "./ReelController", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMinusBttn(extras) {
    _reporterNs.report("MinusBttn", "./MinusBttn", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPlusBttn(extras) {
    _reporterNs.report("PlusBttn", "./PlusBttn", _context.meta, extras);
  }

  function _reportPossibleCrUseOfWinLines(extras) {
    _reporterNs.report("WinLines", "./WinLines", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Color = _cc.Color;
    }, function (_unresolved_2) {
      MockApi = _unresolved_2.MockApi;
    }, function (_unresolved_3) {
      UIController = _unresolved_3.UIController;
    }, function (_unresolved_4) {
      WinEffectController = _unresolved_4.WinEffectController;
    }, function (_unresolved_5) {
      PlayButton = _unresolved_5.PlayButton;
    }, function (_unresolved_6) {
      ReelController = _unresolved_6.ReelController;
    }, function (_unresolved_7) {
      MinusBttn = _unresolved_7.MinusBttn;
    }, function (_unresolved_8) {
      PlusBttn = _unresolved_8.PlusBttn;
    }, function (_unresolved_9) {
      WinLines = _unresolved_9.WinLines;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "279502he65PTZLwFpBycv5j", "Main", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Color', 'Node', 'Label']);

      ({
        ccclass
      } = _decorator);

      _export("WIN_LINE_COLORS", WIN_LINE_COLORS = {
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
        12: new Color("#FF4500")
      });

      _export("Main", Main = (_dec = ccclass("Main"), _dec(_class = class Main extends Component {
        constructor() {
          super(...arguments);
          this.POSSIBLE_BETS = [0.1, 0.15, 0.2, 0.5, 1, 2, 5, 10, 15, 20, 25];
          this._betIndex = 0;
          this.isLoading = false;
          this.balance = 0;
          this.bet = 0;
          this.playButton = void 0;
          this.reelController = void 0;
          this.uiController = void 0;
          this.winEffectController = void 0;
          this.plusBttn = void 0;
          this.minusBttn = void 0;
          this.noBalanceLabel = void 0;
          this.winLines = void 0;
        }

        onLoad() {
          this.playButton = this.node.getChildByName("PlayButton").getComponent(_crd && PlayButton === void 0 ? (_reportPossibleCrUseOfPlayButton({
            error: Error()
          }), PlayButton) : PlayButton);
          this.reelController = this.node.getChildByName("reelsGrid").getComponent(_crd && ReelController === void 0 ? (_reportPossibleCrUseOfReelController({
            error: Error()
          }), ReelController) : ReelController);
          this.winEffectController = this.node.getChildByName("reelsGrid").getComponent(_crd && WinEffectController === void 0 ? (_reportPossibleCrUseOfWinEffectController({
            error: Error()
          }), WinEffectController) : WinEffectController);
          this.uiController = this.node.getChildByName("Stats").getComponent(_crd && UIController === void 0 ? (_reportPossibleCrUseOfUIController({
            error: Error()
          }), UIController) : UIController);
          this.plusBttn = this.node.getChildByName("PlusBttn").getComponent(_crd && PlusBttn === void 0 ? (_reportPossibleCrUseOfPlusBttn({
            error: Error()
          }), PlusBttn) : PlusBttn);
          this.minusBttn = this.node.getChildByName("MinusBttn").getComponent(_crd && MinusBttn === void 0 ? (_reportPossibleCrUseOfMinusBttn({
            error: Error()
          }), MinusBttn) : MinusBttn);
          this.winLines = this.node.getChildByName("WinLines").getComponent(_crd && WinLines === void 0 ? (_reportPossibleCrUseOfWinLines({
            error: Error()
          }), WinLines) : WinLines);
          this.noBalanceLabel = this.node.getChildByName("NoBalance");
          this.noBalanceLabel.active = false;
          (_crd && MockApi === void 0 ? (_reportPossibleCrUseOfMockApi({
            error: Error()
          }), MockApi) : MockApi).onInitData(this.handleInitResponse.bind(this));
          (_crd && MockApi === void 0 ? (_reportPossibleCrUseOfMockApi({
            error: Error()
          }), MockApi) : MockApi).onPlayResponse(this.handlePlayResponse.bind(this));
          (_crd && MockApi === void 0 ? (_reportPossibleCrUseOfMockApi({
            error: Error()
          }), MockApi) : MockApi).init();
        }

        onPlayPressed() {
          var _this = this;

          return _asyncToGenerator(function* () {
            if (_this.isLoading) return;
            _this.isLoading = true;

            _this.playButton.setEnabled(false);

            _this.plusBttn.setEnabled(false);

            _this.minusBttn.setEnabled(false);

            _this.winEffectController.clearReelsBorders();

            _this.winLines.updateWonLaneLabels([]);

            _this.uiController.updateWonPerRoundLabel(0);

            _this.reelController.startSpin();

            (_crd && MockApi === void 0 ? (_reportPossibleCrUseOfMockApi({
              error: Error()
            }), MockApi) : MockApi).play();
          })();
        }

        onBetIncrease() {
          var _this2 = this;

          return _asyncToGenerator(function* () {
            if (_this2.isLoading) {
              return;
            }

            _this2._betIndex < _this2.POSSIBLE_BETS.length - 1 ? _this2._betIndex++ : _this2.POSSIBLE_BETS.length - 1;
            _this2.bet = _this2.POSSIBLE_BETS[_this2._betIndex];

            _this2.uiController.updateBetAmountLabel(_this2.bet);
          })();
        }

        onBetDecrease() {
          var _this3 = this;

          return _asyncToGenerator(function* () {
            if (_this3.isLoading) {
              return;
            }

            _this3._betIndex > 0 ? _this3._betIndex-- : 0;
            _this3.bet = _this3.POSSIBLE_BETS[_this3._betIndex];

            _this3.uiController.updateBetAmountLabel(_this3.bet);
          })();
        }

        handleInitResponse(data) {
          console.log("Init received:", data);
          this.balance = data.balance;
          this.bet = data.defaultBet;
          this._betIndex = this.POSSIBLE_BETS.indexOf(this.bet);
          this.uiController.updateBalanceLabel(this.balance);
          this.reelController.applyGridImages(data.defaultReels);
          this.uiController.updateBetAmountLabel(data.defaultBet);
        }

        handlePlayResponse(data) {
          var _this4 = this;

          return _asyncToGenerator(function* () {
            console.log("Play received:", data);
            yield _this4.reelController.stopSpin(data.reels);
            _this4.balance -= _this4.bet;
            _this4.balance += data.totalWin;

            _this4.uiController.updateBalanceLabel(_this4.balance);

            _this4.uiController.updateWonPerRoundLabel(data.totalWin);

            _this4.winLines.updateWonLaneLabels(data.winLines);

            for (var line of data.winLines) {
              var _WIN_LINE_COLORS$line;

              var color = (_WIN_LINE_COLORS$line = WIN_LINE_COLORS[line.lineNumber]) != null ? _WIN_LINE_COLORS$line : new Color(255, 255, 255);
              yield _this4.winEffectController.drawWinningReelsBordersAndAnimate(line.winIndexes, color, line.lineNumber);
            }

            _this4.isLoading = false;

            if (_this4.balance === 0) {
              _this4.playButton.hide();

              _this4.noBalanceLabel.active = true;
            } else {
              _this4.playButton.setEnabled(true);

              _this4.plusBttn.setEnabled(true);

              _this4.minusBttn.setEnabled(true);
            }
          })();
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ee5c665c99d2e1b89cbb0425d20ddabcfe5eb6d7.js.map