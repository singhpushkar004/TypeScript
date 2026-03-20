var Bank = /** @class */ (function () {
    function Bank() {
        this.balance = 0;
    }
    Object.defineProperty(Bank.prototype, "getBalance", {
        get: function () {
            return this.balance;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Bank.prototype, "setBalance", {
        set: function (amount) {
            this.balance = amount;
        },
        enumerable: false,
        configurable: true
    });
    return Bank;
}());
var a = new Bank();
a.setBalance = 200000;
console.log(a.getBalance);
