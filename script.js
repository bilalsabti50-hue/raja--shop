// ========================================
// بيانات المنتجات وإنشاء البطاقات
// ========================================

const products = [
    {
        name: 'قميص الموسم الجديد',
        price: 350,
        image: 'images/jersey1.jpg.jpeg',
        href: 'product-card.html?name=Jersey-RCA-1&price=450&img=images/jersey1.jpg.jpeg',
        badge: 'جديد'
    },
    {
        name: 'قميص خارجي',
        price: 350,
        image: 'images/jersey11.jpg.jpeg',
        href: 'product-card2.html?name=Jersey-RCA-1&price=450&img=images/jersey11.jpg.jpeg'
    },
    {
        name: 'Ensemble Hoodie & Pantalon',
        price: 650,
        image: 'images/jersey13.jpg.jpeg',
        href: 'product-card3.html?name=Jersey-RCA-1&price=450&img=images/jersey13.jpg.jpeg'
    },
    {
        name: 'coupe-vent imperméable',
        price: 500,
        image: 'images/jersey20.jpg.jpeg',
        href: 'product-card4.html?name=Jersey-RCA-1&price=450&img=images/jersey20.jpg.jpeg'
    },
    {
        name: 'قميصان جديدان 2026 أخضر وأسود',
        price: 350,
        image: 'images/jersey38.jpg.jpeg',
        href: 'product-card5.html?name=Jersey-RCA-1&price=450&img=images/jersey38.jpg.jpeg'
    }
];

// دالة إنشاء بطاقة منتج
function createProductCard(product) {
    return `
        <div class="col-md-3 col-sm-6 flex-shrink-0">
            <div class="product-card h-100 shadow-lg border-0 rounded-4 overflow-hidden position-relative group">
                ${product.badge ? `<span class="badge bg-success position-absolute top-0 start-0 m-3 rounded-pill px-3 py-2">${product.badge}</span>` : ''}
                
                <a href="${product.href}" class="text-decoration-none text-dark d-block h-100">
                    <div class="img-wrapper position-relative overflow-hidden">
                        <img src="${product.image}" class="product-img w-100" alt="${product.name}" style="object-fit: cover; height: 320px;">
                        <div class="overlay bg-dark bg-opacity-50 position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center opacity-0 transition-opacity">
                            <span class="btn btn-light rounded-circle p-3 shadow"><i class="fas fa-eye"></i></span>
                        </div>
                    </div>
                    <div class="card-body text-center p-4 d-flex flex-column">
                        <h5 class="card-title fw-bold mb-2">${product.name}</h5>
                        <p class="text-muted small mb-3">${product.description || 'جودة ممتازة'}</p>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="price-tag fs-5 fw-bold text-success">${product.price} درهم</span>
                            <button class="btn btn-add-cart btn-sm rounded-pill px-4" onclick="addToCartWithData(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                                <i class="fas fa-cart-plus"></i> أضف للسلة
                            </button>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    `;
}

// إضافة المنتجات للصفحة
function renderProducts() {
    const container = document.getElementById('productsContainer');
    container.innerHTML = products.map(createProductCard).join('');
}

// ========================================
// سلة التسوق
// ========================================

function addToCartWithData(productData) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.name === productData.name);
    
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        productData.quantity = 1;
        cart.push(productData);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('✅ تم إضافة "' + productData.name + '" للسلة!');
    updateCartBadge();
}

function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// ========================================
// التمرير التفاعلي
// ========================================

function initScrollControls() {
    const container = document.getElementById('productsContainer');
    const scrollLeftBtn = document.getElementById('scrollLeft');
    const scrollRightBtn = document.getElementById('scrollRight');

    scrollLeftBtn.addEventListener('click', () => {
        container.scrollBy({ left: -300, behavior: 'smooth' });
    });

    scrollRightBtn.addEventListener('click', () => {
        container.scrollBy({ left: 300, behavior: 'smooth' });
    });

    container.addEventListener('scroll', () => {
        const scrollLeft = container.scrollLeft;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        
        scrollLeftBtn.style.opacity = scrollLeft === 0 ? '0.5' : '1';
        scrollRightBtn.style.opacity = scrollLeft + clientWidth >= scrollWidth - 10 ? '0.5' : '1';
    });
}

// ========================================
// تهيئة الصفحة
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // إضافة المنتجات
    renderProducts();
    
    // تحديث عداد السلة
    updateCartBadge();
    
    // تهيئة التمرير
    initScrollControls();
});
const cartButton = document.getElementById('cart-button');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartBtn = document.getElementById('close-cart');
const cartCount = document.getElementById('cart-count');
const cartItemsCount = document.getElementById('cart-items-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartSubtotal = document.getElementById('cart-subtotal');

// بيانات العربة (تستبدل ببيانات حقيقية من النظام)
let cartItemsData = [
 
];

// فتح/غلق السلة
cartButton.addEventListener('click', e => {
    e.preventDefault();
    cartSidebar.classList.toggle('open');
    if (cartSidebar.classList.contains('open')) {
        renderCart();
    }
});
closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

// تحديث عداد العناصر
function updateCartCount() {
    let total = cartItemsData.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = total;
    cartItemsCount.textContent = total;
}

// تحديث المجموع الفرعي
function updateSubtotal() {
    let subtotalVal = cartItemsData.reduce((acc, item) => acc + item.price * item.quantity, 0);
    cartSubtotal.textContent = `$${subtotalVal.toFixed(2)}`;
}

// حذف عنصر من السلة
function removeItem(id) {
    cartItemsData = cartItemsData.filter(item => item.id !== id);
    renderCart();
}

// تعديل الكمية
function changeQuantity(id, delta) {
    let item = cartItemsData.find(i => i.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity < 1) item.quantity = 1;
    renderCart();
}

// عرض العناصر في السلة
function renderCart() {
    updateCartCount();
    updateSubtotal();
    cartItemsContainer.innerHTML = '';

    if(cartItemsData.length === 0){
        cartItemsContainer.innerHTML = '<p class="empty-message">لا يوجد عناصر في السلة</p>';
        return;
    }

    cartItemsData.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';

        // الصورة
        const img = document.createElement('img');
        img.src = item.img;
        img.alt = item.name;

        // التفاصيل 
        const detailsDiv = document.createElement('div');
        detailsDiv.className = 'cart-item-details';

        const nameP = document.createElement('p');
        nameP.className = 'cart-item-name';
        nameP.textContent = item.name;

        const priceP = document.createElement('p');
        priceP.className = 'cart-item-price';
        priceP.textContent = `$${item.price}`;

        // الكمية مع أزرار +
        const qtyDiv = document.createElement('div');
        qtyDiv.className = 'cart-item-quantity';

        const btnMinus = document.createElement('button');
        btnMinus.textContent = '-';
        btnMinus.onclick = () => changeQuantity(item.id, -1);

        const qtySpan = document.createElement('span');
        qtySpan.textContent = item.quantity;

        const btnPlus = document.createElement('button');
        btnPlus.textContent = '+';
        btnPlus.onclick = () => changeQuantity(item.id, +1);

        qtyDiv.appendChild(btnMinus);
        qtyDiv.appendChild(qtySpan);
        qtyDiv.appendChild(btnPlus);

        detailsDiv.appendChild(nameP);
        detailsDiv.appendChild(priceP);
        detailsDiv.appendChild(qtyDiv);

        // زر الحذف
        const btnRemove = document.createElement('span');
        btnRemove.className = 'cart-item-remove';
        btnRemove.title = 'حذف العنصر';
        btnRemove.innerHTML = '&times;';
        btnRemove.onclick = () => removeItem(item.id);

        // تجميع العنصر   
        itemDiv.appendChild(img);
        itemDiv.appendChild(detailsDiv);
        itemDiv.appendChild(btnRemove);

        cartItemsContainer.appendChild(itemDiv);
    });
}

// تهيئة العرض عند تحميل الصفحة
renderCart();