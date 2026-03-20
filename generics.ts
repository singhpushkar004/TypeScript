function identity<T>(value:T):T{
    return value;
}
let num = identity<number>(20)
let str = identity<string>("abc");
console.log(num);
console.log(str);
