// 1. 飲品資料庫
const products = [
    { id: 1,  name: "經典美式", en: "Americano", price: 70, category: "coffee", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400" },
    { id: 2,  name: "絲滑拿鐵", en: "Latte", price: 90, category: "coffee", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400" },
    { id: 3,  name: "卡布奇諾", en: "Cappuccino", price: 90, category: "coffee", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400" },
    { id: 4,  name: "焦糖瑪奇朵", en: "Caramel Macchiato", price: 95, category: "coffee", img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400" },
    { id: 5,  name: "巧克力奶茶", en: "Chocolate Milk Tea", price: 75, category: "milk", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400" },
    { id: 6,  name: "抹茶拿鐵", en: "Matcha Latte", price: 75, category: "milk", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400" },
    { id: 7,  name: "香草奶茶", en: "Vanilla Milk Tea", price: 80, category: "milk", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400" },
    { id: 8,  name: "黑糖牛奶", en: "Brown Sugar Milk", price: 85, category: "milk", img: "https://teakandthyme.com/wp-content/uploads/2022/11/brown-sugar-milk-tea-DSC_0462-1x1-1200.jpg" },
    { id: 9,  name: "靜岡厚焙茶", en: "Roasted Hojicha", price: 75, category: "tea", img: "https://rurulife.tw/wp-content/uploads/pixnet/42587e395804485e9d9ed7cb5cd7746c.jpg" },
    { id: 10, name: "檸檬紅茶", en: "Lemon Black Tea", price: 75, category: "tea", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" },
    { id: 11, name: "鴛鴦咖啡奶茶", en: "Yuan Yang", price: 75, category: "tea", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" },
    { id: 12, name: "白桃烏龍茶", en: "Peach Oolong Tea", price: 75, category: "tea", img: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400" }
];

let cart = [];
const MIN_ORDER = 150;

// 2. 核心功能
function initMenu(data = products) {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = '';
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item';
        card.innerHTML = `
            <img src="${item.img}" class="item-img">
            <span class="item-name">${item.name}</span>
            <span class="item-en">${item.en}</span>
            <span class="price">$${item.price}</span>
        `;
        card.onclick = () => { cart.push(item); renderCart(); };
        grid.appendChild(card);
    });
}

function filterMenu(category) {
    // 按鈕樣式切換
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    // 篩選品項
    const filtered = (category === 'all') ? products : products.filter(p => p.category === category);
    initMenu(filtered);
}

function renderCart() {
    const list = document.getElementById('cart-list');
    const totalEl = document.getElementById('total-amount');
    const diffEl = document.getElementById('diff-amount');
    const fill = document.getElementById('progress-fill');
    const btn = document.getElementById('checkout-btn');
    const statusMsg = document.getElementById('min-status-msg');
    const diffLabel = document.getElementById('diff-label');

    list.innerHTML = cart.length === 0 ? '<div class="empty-msg">請由左方選擇飲品</div>' : '';
    let total = 0;
    
    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML = `<span>${item.name}</span><span>$${item.price}</span>`;
        list.appendChild(row);
        total += item.price;
    });

    totalEl.innerText = total;

    // 低消進度邏輯
    if (total >= MIN_ORDER) {
        statusMsg.innerText = "已達低消門檻";
        statusMsg.style.color = "var(--primary)";
        diffLabel.style.display = "none";
        fill.style.width = "100%";
        btn.disabled = false;
        btn.innerText = "立即結帳";
    } else {
        const diff = MIN_ORDER - total;
        statusMsg.innerText = "低消門檻 NT$ 150";
        statusMsg.style.color = "var(--warn)";
        diffLabel.style.display = "inline";
        diffEl.innerText = diff;
        fill.style.width = (total / MIN_ORDER * 100) + "%";
        btn.disabled = true;
        btn.innerText = `還差 $${diff} 結帳`;
    }
}

function processCheckout() {
    alert(`【訂單已發送】\n總計 NT$ ${document.getElementById('total-amount').innerText}\n請於掃描區支付。飲品製作中...`);
    cart = [];
    renderCart();
}

// 3. 系統工具
function updateTime() {
    const now = new Date();
    document.getElementById('live-date').innerText = now.toLocaleDateString('zh-TW');
    document.getElementById('live-clock').innerText = now.toLocaleTimeString('it-IT');
}

// 4. 啟動
setInterval(updateTime, 1000);
updateTime();
initMenu();