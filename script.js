const products = [
    // 一、核心飲品：咖啡類 (category: 'coffee')
    { id: 1, name: "美式咖啡(熱/冰)", en: "Americano", price: 100, category: "coffee", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400" },
    { id: 2, name: "拿鐵(熱/冰)", en: "Latte", price: 130, category: "coffee", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400" },
    { id: 3, name: "燕麥奶拿鐵", en: "Oat Milk Latte", price: 150, category: "coffee", img: "https://images.unsplash.com/photo-1741461500711-59b03bceb2ce?q=80&w=1238&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 4, name: "焦糖拿鐵", en: "Caramel Latte", price: 150, category: "coffee", img: "https://images.unsplash.com/photo-1599398054066-846f28917f38?w=400" },
    { id: 5, name: "榛果拿鐵", en: "Hazelnut Latte", price: 150, category: "coffee", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" },
    { id: 6, name: "黑糖拿鐵", en: "Brown Sugar Latte", price: 150, category: "coffee", img: "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=400" },
    { id: 7, name: "冰磚咖啡", en: "Ice Cube Coffee", price: 140, category: "coffee", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400" },
    { id: 8, name: "檸檬美式", en: "Lemon Americano", price: 130, category: "coffee", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" },
    { id: 9, name: "蜂蜜美式", en: "Honey Americano", price: 130, category: "coffee", img: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?w=400" },
    { id: 10, name: "氣泡美式", en: "Sparkling Americano", price: 140, category: "coffee", img: "https://www.tripodcoffee.com.au/cdn/shop/articles/Untitled_design_4_720x-min.png?v=1626698502" },

    // 二、非咖啡飲品 (category: 'non-coffee')
    { id: 11, name: "熱可可", en: "Hot Cocoa", price: 120, category: "non-coffee", img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 12, name: "冰可可", en: "Iced Cocoa", price: 130, category: "non-coffee", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400" },
    { id: 13, name: "抹茶歐蕾", en: "Matcha Au Lait", price: 140, category: "non-coffee", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400" },
    { id: 14, name: "黑芝麻歐蕾", en: "Black Sesame Au Lait", price: 140, category: "non-coffee", img: "https://images.unsplash.com/photo-1646406607380-ff871f70dfdb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 15, name: "伯爵紅茶(熱/冰)", en: "Earl Grey Tea", price: 100, category: "non-coffee", img: "https://plus.unsplash.com/premium_photo-1692134806288-dcc037abd42f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 16, name: "茉莉綠茶(熱/冰)", en: "Jasmine Green Tea", price: 100, category: "non-coffee", img: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400" },
    { id: 17, name: "蜂蜜檸檬茶", en: "Honey Lemon Tea", price: 120, category: "non-coffee", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400" },

    // 三、氣泡飲 / 冷飲 (category: 'soda')
    { id: 18, name: "檸檬氣泡水", en: "Lemon Soda", price: 120, category: "soda", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" },
    { id: 19, name: "蜂蜜柚子氣泡", en: "Honey Yuzu Soda", price: 140, category: "soda", img: "https://images.unsplash.com/photo-1728777187102-1ed5cd6346d5?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 20, name: "藍柑橘氣泡飲", en: "Blue Curacao Soda", price: 140, category: "soda", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400" },
    { id: 21, name: "葡萄氣泡飲", en: "Grape Soda", price: 140, category: "soda", img: "https://images.unsplash.com/photo-1725791256107-c109f8f5eb37?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },

    // 四、小點心 (category: 'snack')
    { id: 22, name: "手工餅乾(2入)", en: "Handmade Cookies", price: 50, category: "snack", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400" },
    { id: 23, name: "布朗尼", en: "Brownie", price: 60, category: "snack", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400" },
    { id: 24, name: "磅蛋糕切片", en: "Pound Cake", price: 60, category: "snack", img: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?w=400" },
    { id: 25, name: "可麗露", en: "Canelé", price: 70, category: "snack", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" },
    { id: 26, name: "巧克力棒", en: "Chocolate Stick", price: 40, category: "snack", img: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400" },
    { id: 27, name: "焦糖爆米花", en: "Caramel Popcorn", price: 50, category: "snack", img: "https://images.unsplash.com/photo-1574201742421-fffd6af7a680?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 28, name: "堅果包", en: "Mixed Nuts", price: 50, category: "snack", img: "https://images.unsplash.com/photo-1536510233921-8e5043fce771?w=400" },

    // 五、組合套餐 (category: 'set')
    { id: 29, name: "咖啡＋餅乾組合", en: "Coffee & Cookie Set", price: 150, category: "set", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400" },
    { id: 30, name: "拿鐵＋布朗尼", en: "Latte & Brownie Set", price: 180, category: "set", img: "https://images.unsplash.com/photo-1522992319-0365e5f11656?w=400" }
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