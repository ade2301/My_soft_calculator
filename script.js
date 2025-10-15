const add = () => {
    console.log(First.value);
    console.log(Second.value);
    const sum = parseFloat(First.value) + parseFloat(Second.value);
    console.log(sum);
    showAns.innerHTML = "Your answer is " + sum;
}
const subtract = () => {
    console.log(First.value);
    console.log(Second.value);
    const difference = parseFloat(First.value) - parseFloat(Second.value);
    console.log(difference);
    showAns.innerHTML = "Your answer is " + difference;
}
const multiply = () => {
    console.log(First.value);
    console.log(Second.value);
    const product = parseFloat(First.value) * parseFloat(Second.value);
    console.log(product);
    showAns.innerHTML = "Your answer is " + product;
}
const divide = () => {
    console.log(First.value);
    console.log(Second.value);
    const quotient  = parseFloat(First.value) / parseFloat(Second.value);
    console.log(quotient);
    showAns.innerHTML = "Your answer is " + quotient;
}