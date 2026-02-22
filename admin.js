// Load products from localStorage or fallback to default
let products = JSON.parse(localStorage.getItem("productsDB")) || [];

// Load from main script if empty (first time)
if(products.length === 0){
    products = [
        { id: 1, name: "Full Cream Milk", icon: "🥛", price: 36, unit: "500ml" },
        { id: 2, name: "Pot Curd", icon: "🥣", price: 45, unit: "250g" },
        { id: 3, name: "Pure Ghee", icon: "🍯", price: 240, unit: "500ml" },
        { id: 4, name: "Paneer Cube", icon: "🧀", price: 50, unit: "200g" }
    ];
    localStorage.setItem("productsDB", JSON.stringify(products));
}

function renderAdminProducts(){
    const list = document.getElementById("admin-product-list");
    list.innerHTML = "";

    products.forEach(p => {
        list.innerHTML += `
        <tr>
            <td>${p.icon} ${p.name}</td>
            <td>₹${p.price}</td>
            <td>${p.unit}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editProduct(${p.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function addProduct(){
    const name = document.getElementById("p-name").value;
    const icon = document.getElementById("p-icon").value;
    const price = parseInt(document.getElementById("p-price").value);
    const unit = document.getElementById("p-unit").value;

    if(!name || !price || !unit){
        alert("Please fill all fields");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name,
        icon,
        price,
        unit
    };

    products.push(newProduct);
    localStorage.setItem("productsDB", JSON.stringify(products));
    renderAdminProducts();
    alert("Product Added Successfully!");
}

function deleteProduct(id){
    products = products.filter(p => p.id !== id);
    localStorage.setItem("productsDB", JSON.stringify(products));
    renderAdminProducts();
}

function editProduct(id){
    const product = products.find(p => p.id === id);
    const newPrice = prompt("Enter new price:", product.price);

    if(newPrice){
        product.price = parseInt(newPrice);
        localStorage.setItem("productsDB", JSON.stringify(products));
        renderAdminProducts();
        alert("Price Updated Successfully!");
    }
}

renderAdminProducts();
