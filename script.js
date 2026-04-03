// 菜单数据
const menuData = [
    {
        id: 1,
        name: '红烧肉',
        description: '传统红烧肉，肥而不腻，入口即化，色泽红亮',
        price: '38元',
        category: 'hot',
        icon: 'fa-drumstick-bite'
    },
    {
        id: 2,
        name: '宫保鸡丁',
        description: '经典川菜，麻辣鲜香，花生酥脆，口感丰富',
        price: '28元',
        category: 'hot',
        icon: 'fa-drumstick-bite'
    },
    {
        id: 3,
        name: '鱼香肉丝',
        description: '酸甜可口，开胃下饭，肉丝滑嫩，木耳爽脆',
        price: '25元',
        category: 'hot',
        icon: 'fa-bacon'
    },
    {
        id: 4,
        name: '糖醋排骨',
        description: '外酥里嫩，酸甜适中，老少皆宜',
        price: '35元',
        category: 'hot',
        icon: 'fa-bone'
    },
    {
        id: 5,
        name: '麻婆豆腐',
        description: '麻辣鲜香，豆腐嫩滑，下饭神器',
        price: '22元',
        category: 'hot',
        icon: 'fa-cube'
    },
    {
        id: 6,
        name: '蒜蓉油麦菜',
        description: '清爽可口，营养健康，蒜香四溢',
        price: '18元',
        category: 'hot',
        icon: 'fa-leaf'
    },
    {
        id: 7,
        name: '拍黄瓜',
        description: '清脆爽口，蒜香浓郁，解腻佳品',
        price: '12元',
        category: 'cold',
        icon: 'fa-carrot'
    },
    {
        id: 8,
        name: '凉拌木耳',
        description: '木耳爽脆，酸辣开胃，营养丰富',
        price: '15元',
        category: 'cold',
        icon: 'fa-cloud'
    },
    {
        id: 9,
        name: '口水鸡',
        description: '麻辣鲜香，鸡肉嫩滑，红油诱人',
        price: '32元',
        category: 'cold',
        icon: 'fa-drumstick-bite'
    },
    {
        id: 10,
        name: '紫菜蛋花汤',
        description: '清淡鲜美，营养丰富，暖胃佳品',
        price: '12元',
        category: 'soup',
        icon: 'fa-mug-hot'
    },
    {
        id: 11,
        name: '酸辣汤',
        description: '酸辣开胃，配料丰富，暖胃驱寒',
        price: '15元',
        category: 'soup',
        icon: 'fa-fire'
    },
    {
        id: 12,
        name: '玉米排骨汤',
        description: '汤鲜味美，排骨软烂，玉米香甜',
        price: '28元',
        category: 'soup',
        icon: 'fa-wine-glass'
    },
    {
        id: 13,
        name: '扬州炒饭',
        description: '粒粒分明，配料丰富，香气扑鼻',
        price: '20元',
        category: 'staple',
        icon: 'fa-bowl-rice'
    },
    {
        id: 14,
        name: '蛋炒饭',
        description: '简单美味，蛋香四溢，家常味道',
        price: '15元',
        category: 'staple',
        icon: 'fa-egg'
    },
    {
        id: 15,
        name: '牛肉面',
        description: '面条劲道，牛肉软烂，汤鲜味美',
        price: '25元',
        category: 'staple',
        icon: 'fa-bowl-food'
    }
];

// 分类图标映射
const categoryIcons = {
    hot: 'fa-fire',
    cold: 'fa-snowflake',
    soup: 'fa-mug-hot',
    staple: 'fa-bowl-rice'
};

const categoryNames = {
    hot: '热菜',
    cold: '凉菜',
    soup: '汤羹',
    staple: '主食'
};

// DOM 元素
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const menuItemsContainer = document.getElementById('menuItems');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryBtns = document.querySelectorAll('.category-btn');

// 当前选中的分类
let currentCategory = 'all';

// 导航菜单切换
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 平滑滚动
const smoothScroll = (target) => {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

// 导航链接点击事件
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target.getAttribute('href');
        smoothScroll(target);
        navLinks.classList.remove('active');
    });
});

// 生成菜单项HTML
const createMenuItemHTML = (item) => {
    const categoryIcon = categoryIcons[item.category];
    const categoryName = categoryNames[item.category];
    
    return `
        <div class="menu-item" data-id="${item.id}" data-category="${item.category}">
            <div class="menu-item-header">
                <h3>${item.name}</h3>
                <span class="price">${item.price}</span>
            </div>
            <p>${item.description}</p>
            <div class="menu-item-footer">
                <span class="category-tag">
                    <i class="fas ${categoryIcon}"></i>
                    ${categoryName}
                </span>
            </div>
        </div>
    `;
};

// 渲染菜单
const renderMenu = (items) => {
    if (items.length === 0) {
        menuItemsContainer.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <p>没有找到匹配的菜品</p>
            </div>
        `;
        return;
    }
    
    menuItemsContainer.innerHTML = items.map(item => createMenuItemHTML(item)).join('');
};

// 筛选菜单
const filterMenu = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    let filteredItems = menuData;
    
    // 按分类筛选
    if (currentCategory !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === currentCategory);
    }
    
    // 按搜索词筛选
    if (searchTerm) {
        filteredItems = filteredItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm) || 
            item.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderMenu(filteredItems);
};

// 分类按钮点击事件
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 更新按钮状态
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // 更新当前分类
        currentCategory = btn.dataset.category;
        
        // 筛选并渲染菜单
        filterMenu();
    });
});

// 搜索功能
const handleSearch = () => {
    filterMenu();
};

searchBtn.addEventListener('click', handleSearch);

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
    // 实时搜索
    handleSearch();
});

// 响应式处理
const handleResize = () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
    }
};

window.addEventListener('resize', handleResize);

// 滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 初始化
const init = () => {
    // 初始渲染所有菜单
    renderMenu(menuData);
    
    // 观察所有卡片元素
    const cards = document.querySelectorAll('.about-card, .menu-item, .contact-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 导航栏滚动效果
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});

navbar.style.transition = 'transform 0.3s ease';