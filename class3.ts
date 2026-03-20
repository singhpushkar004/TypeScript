class Animal{
         speak():void{
        console.log("Animal Sound");        
    }
}
class cat extends Animal{
        speak(): void {
            console.log("Meow Meow");
            
        }
}
const a = new cat();
a.speak()