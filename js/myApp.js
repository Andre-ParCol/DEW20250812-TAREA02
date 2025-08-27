// Datos de productos por categoría
const products = {
    frutas: [
        { id: 1, name: "Manzanas", price: 6.00 },
        { id: 2, name: "Fresas", price: 12.00 },
        { id: 3, name: "Peras", price: 7.00 }
    ],
    verduras: [
        { id: 4, name: "Lechuga", price: 3.50 },
        { id: 5, name: "Tomates", price: 5.80 },
        { id: 6, name: "Zanahorias", price: 4.00 },
        { id: 7, name: "Brócoli", price: 6.50 }
    ],
    otros: [
        { id: 8, name: "Pan", price: 8.00 },
        { id: 9, name: "Leche", price: 7.50 },
        { id: 10, name: "Huevos", price: 9.00 },
        { id: 11, name: "Arroz", price: 10.50 },
        { id: 12, name: "Aceite", price: 15.00 }
    ]
};

// Carrito de compras
let cart = [];

// Cargar productos según la categoría seleccionada
function loadProducts(category) {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';
    
    const categoryProducts = products[category];
    
    // Crear título de categoría
    const categoryTitle = document.createElement('h4');
    categoryTitle.className = 'category-title';
    
    if (category === 'frutas') {
        categoryTitle.innerHTML = '<i class="fas fa-apple-alt"></i> Frutas';
    } else if (category === 'verduras') {
        categoryTitle.innerHTML = '<i class="fas fa-carrot"></i> Verduras';
    } else {
        categoryTitle.innerHTML = '<i class="fas fa-archive"></i> Otros';
    }
    
    productList.appendChild(categoryTitle);
    
    // Crear tabla para productos
    const table = document.createElement('table');
    table.className = 'table product-table';
    
    // Crear encabezado de tabla
    const thead = document.createElement('thead');
    thead.className = 'table-success';
    thead.innerHTML = `
        <tr>
            <th>ITEM</th>
            <th>PRICE</th>
            <th>CANT</th>
            <th>ACCIÓN</th>
        </tr>
    `;
    table.appendChild(thead);
    
    // Crear cuerpo de tabla
    const tbody = document.createElement('tbody');
    
    // Crear elementos para cada producto
    categoryProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>S/ ${product.price.toFixed(2)}</td>
            <td>
                <input type="number" class="form-control quantity-input" id="quantity-${product.id}" min="1" value="1">
            </td>
            <td>
                <button class="btn btn-add btn-sm" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Agregar
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    table.appendChild(tbody);
    productList.appendChild(table);
}

// Agregar producto al carrito
function addToCart(productId) {
    // Buscar el producto en todas las categorías
    let productToAdd = null;
    for (const category in products) {
        const foundProduct = products[category].find(p => p.id === productId);
        if (foundProduct) {
            productToAdd = foundProduct;
            break;
        }
    }
    
    if (!productToAdd) return;
    
    const quantityInput = document.getElementById(`quantity-${productId}`);
    const quantity = parseInt(quantityInput.value) || 1;
    
    // Verificar si el producto ya está en el carrito
    const existingItem = cart.find(item => item.product.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            product: productToAdd,
            quantity: quantity
        });
    }
    
    updateCart();
    
    // Resetear la cantidad a 1
    quantityInput.value = 1;
}

// Eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    updateCart();
}

// Actualizar la visualización del carrito
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<tr><td colspan="5" class="text-center">El carrito está vacío</td></tr>';
        totalAmount.textContent = 'S/ 0.00';
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const subtotal = item.product.price * item.quantity;
        total += subtotal;
        
        cartHTML += `
            <tr>
                <td>${item.product.name}</td>
                <td>${item.quantity}</td>
                <td>S/ ${item.product.price.toFixed(2)}</td>
                <td>S/ ${subtotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-remove btn-sm" onclick="removeFromCart(${item.product.id})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
    
    cartItems.innerHTML = cartHTML;
    totalAmount.textContent = `S/ ${total.toFixed(2)}`;
}

// Inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    // Cargar productos iniciales (frutas)
    loadProducts('frutas');
    
    // Configurar el evento change para el selector de categoría
    document.getElementById('categorySelect').addEventListener('change', function() {
        loadProducts(this.value);
    });
});