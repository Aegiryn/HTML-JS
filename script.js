function mifuncion() {
    let miarrayv = []
    console.log("Se declaró un array vacío:", miarrayv);
    
    let miarray = [1, 2, 3, 4, 5];
    const objetonum = {
        original: miarray,
        pares: miarray.filter(num => num % 2 ===0)
    }

    miarray.push(5);
    console.log("Lista base después de agregar un elemento", objetonum.original);
    console.log("Lista de números pares después de agregar un elemento", objetonum.pares);
}