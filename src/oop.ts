// Refer Chat: Private vs Protected in Ts


// class Chai{ 
//     flavor: string="";
//     price: number=0;

//     constructor(flavor:string, price: number)
//     {
//           this.flavor=flavor;
//           this.price=price
//     }

// }

// new Chai("Ginger",20)

class Chai {
    public flavor: string = "Masala"
    private secretIngredient: number = 1; // private property are accessible only within the class

    // whenever we create private variable, so we create a method to access the property since we cannot directly access the private property
    reveal() {
        console.log(this.secretIngredient)
    }
}

const a = new Chai()
a.flavor;
a.reveal();



// const ans=new Chai();
// I can also access "secretIngredient" but ts autocomplete will not show suggestion for this, since here at compilation time ts will show error as "secretIngredient" is a private variable, but "secretIngredient" exist on the newly created object at run time 
// console.log((ans as any).secretIngredient)


class Shop {
    protected x: number = 1;
       
    printX() {
        console.log("x from shop is: ", this.x)
    }
}

class Branch extends Shop {
      
    getX() {
        console.log('x is: ', this.x);
    }
}

const b = new Branch();

b.getX()
b.printX()


class Walet{
     #balance:number=100; // if we declare private variable using # syntax then they will not be accessible even in runtime 
     show()
     {
          console.log("balance is: ",this.#balance)
     }
}

new Walet().show()


class Cup{
      readonly capacity:number=1; // readonly is just a compile time check, does not exist in runtime 
}

const cc= new Cup();


class ModerChai{
       private _sugar: string=""

       get Sugar()
       {
          return this._sugar
       }

       set Sugar(sugar: string){
           this._sugar=sugar
       }
}

const c= new ModerChai()
c.Sugar



// Static Members 
class EkChai{
      static shopName= 'ChaiCodeCoffee'

      constructor(public xys:string){}
}
const ee= new EkChai('')
console.log(EkChai.shopName)


abstract class Drink {
     abstract make(): void
}


class MyChai extends Drink{
     make()
     {
          console.log("hello ")
     }
}



// example of composition 
class Heater{
      heat(){

      }
}

class ChaiMaker{
          constructor(public heater: Heater){}

          makeChai(){

            // since this method will be on instance and instance have a property heater which is of type Heater and that intance have a method heat 
             this.heater.heat
          }
}

