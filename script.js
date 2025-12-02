x = [1, 2, 3];

function multArray(arr){
    let mult = []
    for( let i = 0; i < arr.length;i++)
    {
        mult.push(arr[i] * 2)
    }
    return mult
}

console.log("Resultado:", multArray(x))