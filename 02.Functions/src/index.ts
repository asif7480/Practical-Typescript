function fn1(): void{
    console.log(`Basic function with no parameter and return type`);
}

function fn2(): string{
    return `Function with a string return type.`
}

function add(n1: number, n2: number): number{
    return n1 + n2
}

const welcome = (username: string): string => `Welcome ${username}`

fn1()
console.log(fn2());
console.log(add(2,5));
console.log(welcome("Asif"));

