class Person{
    public name:string;
    protected balance:string;
    private age:number;
    constructor(name:string,balance:string,age:number)
    {
        this.name = name;
        this.balance = balance;
        this.age = age
    }
    
}
const p1 = new Person("Pushkar Singh","1000",20)
console.log(p1);
