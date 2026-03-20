class Bank{
    private balance :number = 0;
    get getBalance():number{
        return this.balance;
    }
    set setBalance(amount:number ){
        this.balance = amount;
    }
}
const a = new Bank();
a.setBalance = 200000;
console.log(a.getBalance);

