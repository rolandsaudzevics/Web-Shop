const productList = document.querySelector('#product-list');

async function fetchProducts() {
    const response = await fetch('https://dummyjson.com/products');

    if (!response.ok) {
        throw new Error('Could not fetch products');
    }

    const data = await response.json();
    return data.products;
}

function renderProducts(products) {
    productList.replaceChildren();

    products.forEach((product) => {
        const card = document.createElement('article');

        const image = document.createElement('img');
        image.src = product.thumbnail;
        image.alt = product.title;

        const title = document.createElement('h3');
        title.textContent = product.title;

        const category = document.createElement('p');
        category.textContent = `Category: ${product.category}`;

        const price = document.createElement('p');
        price.textContent = `$${product.price.toFixed(2)}`;

        card.append(image, title, category, price);
        productList.append(card);
    });
}


async function loadProducts() {
    try {
        const products = await fetchProducts();
        renderProducts(products);
    } catch (error) {
        console.error(error);
        productList.textContent = 'Failed to load products.';
    }
}
loadProducts();