var Person = /** @class */ (function () {
    function Person(name, balance, age) {
        this.name = name;
        this.balance = balance;
        this.age = age;
    }
    return Person;
}());
var p1 = new Person("Pushkar Singh", "1000", 20);
console.log(p1);
