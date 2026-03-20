class Person{
    name:string;
    age:number;

    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }
    greet():string{
        return `Hello , My Name is ${this.name}`
    }
}
const p1= new Person("Pushkar SIngh",22);
console.log(p1);
console.log(p1.greet());


