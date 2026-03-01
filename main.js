let products = [
  { id: 1, name: "Wireless Mouse", price: 25.99, quantity: 150 },
  { id: 2, name: "Mechanical Keyboard", price: 89.99, quantity: 45 },
  { id: 3, name: "27-inch Monitor", price: 249.50, quantity: 12 },
  { id: 4, name: "USB-C Hub", price: 34.00, quantity: 88 },
  { id: 5, name: "Noise Cancelling Headphones", price: 199.99, quantity: 23 }
];


function display() {
    let tableBody = document.getElementById("tableBody");

    tableBody.innerHTML = ""; 

    for (let product of products) {
        tableBody.innerHTML += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.quantity}</td>
                <td>
                    <button onclick="deleteProduct(${product.id})">Delete</button>
                </td>
            </tr>`;
    }
}

function deleteProduct(productId){
    let newProducts = products.filter((p) => p.id != productId);
    products = newProducts;
    display();
}

function sortByQuantity(){
    products.sort((a,b) => a.quantity - b.quantity);
    display();
}

function sortByPrice(){
    products.sort((a,b) => a.price - b.price);
    display();
}

function sortByName(){
    products.sort((a,b) => a.name - b.name);
    display();
}

function sortById(){
    products.sort((a,b) => a.id - b.id);
    display();
}

function sortByQuantityReverse(){
    products.sort((a,b) => b.quantity - a.quantity);
    display();
}

function sortByPriceReverse(){
    products.sort((a,b) => b.price - a.price);
    display();
}

function sortByNameReverse(){
    products.sort((a,b) => b.name - a.name);
    display();
}

function sortByIdReverse(){
    products.sort((a,b) => b.id - a.id);
    display();
}

function addProduct(){
document.getElementById("productForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevents the page from refreshing

    // 1. Create a FormData object from the form
    const formData = new FormData(this);

    // 2. Convert FormData into a simple object
    const newProduct = {
        id: formData.get("productId"),
        name: formData.get("productName"),
        price: parseFloat(formData.get("price")),
        quantity: parseInt(formData.get("quantity"))
    };

    // 3. Add the new product to your array
    products.push(newProduct);

    // 4. Update the display and clear the form
    display(); 
    this.reset(); 
});
}
