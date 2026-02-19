
class ATM {
  constructor() {
    this.balance = 1000;
    this.currentInput = "";

    this.display = document.querySelector("#display");
    this.balanceBtn = document.querySelector("#balanceBtn");
    this.depositBtn = document.querySelector("#depositBtn");
    this.withdrawBtn = document.querySelector("#withdrawBtn");
    this.exitBtn = document.querySelector("#exitBtn");

    this.numberButtons = document.querySelectorAll(
      ".numpad button:not(.clear):not(.enter)",
    );

    this.clearBtn = document.querySelector(".clear");
    this.enterBtn = document.querySelector(".enter");

    this.init();
  }

  init() {
    this.numberButtons.forEach((button) => {
      button.addEventListener("click", (e) => this.handleNumber(e));
    });

    this.balanceBtn.addEventListener("click", () => this.showBalance());
    this.depositBtn.addEventListener("click", () => this.deposit());
    this.withdrawBtn.addEventListener("click", () => this.withdraw());
    this.exitBtn.addEventListener("click", () => this.exit());
    this.clearBtn.addEventListener("click", () => this.clear());
  }


  updateDisplay(text) {
    this.display.textContent = text;
  }

  handleNumber(event) {
    this.currentInput += event.target.textContent;
    this.updateDisplay(this.currentInput);
  }

  showBalance() {
    this.updateDisplay(`ბალანსი: ${this.balance}₾`);
  }

  deposit() {
    if (!this.currentInput) return;

    this.balance += Number(this.currentInput);
    this.updateDisplay("დაემატა თანხა!");
    this.currentInput = "";
  }

  withdraw() {
    if (!this.currentInput) return;

    const amount = Number(this.currentInput);

    if (amount <= this.balance) {
      this.balance -= amount;
      this.updateDisplay("გატანილია!");
    } else {
      this.updateDisplay("არასაკმარისი თანხა!");
    }

    this.currentInput = "";
  }

  clear() {
    this.currentInput = "";
    this.updateDisplay("");
  }

  exit() {
    this.currentInput = "";
    this.updateDisplay("გმადლობთ 👋");
  }
}

new ATM();
