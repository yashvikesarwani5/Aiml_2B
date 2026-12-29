let a = [10, 20, 5, 30];
let max = a[0];

for(let i = 0; i < a.length; i++) {
    if(a[i] > max)
        max = a[i];
}

console.log("Largest =", max);