function chai(type: string, cups: number) {
    console.log(`Making ${cups} cups of ${type}`)
}

chai("Masala Chai", 1);

function getNumber(): number // here defining the return type of the function 
{
    return 2
}

function logging(): void {
    console.log("logging ")
}

function one(a?: string): string | undefined {
    if (!a) {
        console.log('please provid a ');
        return;
    }
    return `a is ${a}`

}


function createChat(order: {
    name: string;
    size: 'small' | 'medium'
}): object {
    return order;
}

createChat({
    name: "Hii",
    size: 'medium'
})