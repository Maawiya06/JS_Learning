let number;

const generate_number = () =>{
    let n1 = Math.random;
    let n2 = n1 * 10;

    n2 = Math.trunc(n2);

    n2 = (n2 % 6) + 1;
    number = n2;
}