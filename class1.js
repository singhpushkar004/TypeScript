var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        return "Hello , My Name is ".concat(this.name);
    };
    return Person;
}());
var p1 = new Person("Pushkar SIngh", 22);
console.log(p1);
console.log(p1.greet());
