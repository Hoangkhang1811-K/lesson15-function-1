const product = ['Apple','Banana','Orange','Apple Iphone 17'];
function editPRoduct(index){
    product[index]= prompt("Enter Product Name: ", product[index]);
    dissPlayProduct();
}
function deleteProduuct(){
    if(confirm("Are you sure to delete this product?")){
        product.splice(index, 1);
        dissPlayProduct();
    }
}
function dissPlayProduct(){
    document.getElementById("totalproduct").innerHTML = `Displaying ${product.length} `;
    let html = "<table>";
    for (let i =0;i < product.length;i++){
        html += `<tr>
        <td>${product[i]}</td>
        <td><button onclick="editPRoduct(${i})"><i class="fa-solid fa-pen-to-square"></i></button></td>
        <td><button onclick="deleteProduuct(${i})"><i class="fa-solid fa-trash"></i></button></td>
       </tr>`
    }
    html += "</table>";
    document.getElementById("tableList").innerHTML = html;

}
dissPlayProduct();
function createProduct(){
    let productName = document.getElementById("productName").value;
    if(productName){
        product.push(productName);;
        document.getElementById("productName").value = "";
        dissPlayProduct();
    } else {
        alert("Please Enter Product Name");
    }

}