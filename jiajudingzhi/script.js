// 作品数据
const workData = [
    {
        id: 1,
        name: '现代简约客厅',
        description: '采用简洁的线条和中性色调，营造现代简约的客厅氛围',
        category: 'living',
        icon: 'fa-couch'
    },
    {
        id: 2,
        name: '北欧风格卧室',
        description: '自然木质元素与柔和色彩结合，打造舒适的北欧风格卧室',
        category: 'bedroom',
        icon: 'fa-bed'
    },
    {
        id: 3,
        name: '美式乡村餐厅',
        description: '温暖的木质餐桌和舒适的餐椅，营造温馨的用餐环境',
        category: 'dining',
        icon: 'fa-utensils'
    },
    {
        id: 4,
        name: '现代极简书房',
        description: '简洁的书桌和书架，创造专注高效的工作学习空间',
        category: 'study',
        icon: 'fa-book'
    },
    {
        id: 5,
        name: '新中式客厅',
        description: '融合传统中式元素与现代设计，展现东方美学',
        category: 'living',
        icon: 'fa-pagelines'
    },
    {
        id: 6,
        name: '工业风格卧室',
        description: '粗犷的金属元素与木质结合，展现工业风格的独特魅力',
        category: 'bedroom',
        icon: 'fa-industry'
    },
    {
        id: 7,
        name: '地中海风格餐厅',
        description: '蓝白配色与自然元素，营造地中海的浪漫氛围',
        category: 'dining',
        icon: 'fa-anchor'
    },
    {
        id: 8,
        name: '日式禅意书房',
        description: '简约的设计和自然材质，创造宁静的禅意空间',
        category: 'study',
        icon: 'fa-leaf'
    }
];

// 分类图标映射
const categoryIcons = {
    living: 'fa-couch',
    bedroom: 'fa-bed',
    dining: 'fa-utensils',
    study: 'fa-book'
};

const categoryNames = {
    living: '客厅',
    bedroom: '卧室',
    dining: '餐厅',
    study: '书房'
};

// DOM 元素
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const workItemsContainer = document.getElementById('workItems');
const categoryBtns = document.querySelectorAll('.category-btn');
const contactForm = document.getElementById('contactForm');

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

// 生成作品项HTML
const createWorkItemHTML = (item) => {
    const categoryIcon = categoryIcons[item.category];
    const categoryName = categoryNames[item.category];
    
    return `
        <div class="work-item" data-id="${item.id}" data-category="${item.category}">
            <div class="work-item-content">
                <div class="work-icon" style="text-align: center; margin-bottom: 1rem;">
                    <i class="fas ${item.icon}" style="font-size: 3rem; color: #8b7355;"></i>
                </div>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="work-category">
                    <i class="fas ${categoryIcon}"></i>
                    ${categoryName}
                </div>
            </div>
        </div>
    `;
};

// 渲染作品
const renderWorks = (items) => {
    if (items.length === 0) {
        workItemsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>没有找到匹配的作品</p>
            </div>
        `;
        return;
    }
    
    workItemsContainer.innerHTML = items.map(item => createWorkItemHTML(item)).join('');
};

// 筛选作品
const filterWorks = () => {
    let filteredItems = workData;
    
    // 按分类筛选
    if (currentCategory !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === currentCategory);
    }
    
    renderWorks(filteredItems);
};

// 分类按钮点击事件
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 更新按钮状态
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // 更新当前分类
        currentCategory = btn.dataset.category;
        
        // 筛选并渲染作品
        filterWorks();
    });
});

// 表单提交处理
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const message = formData.get('message');
        
        // 模拟表单提交
        alert('您的咨询已提交，我们将尽快与您联系！');
        contactForm.reset();
    });
}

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
    // 初始渲染所有作品
    renderWorks(workData);
    
    // 观察所有卡片元素
    const cards = document.querySelectorAll('.service-card, .work-item, .contact-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // 观察统计数字
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        
        const updateStat = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateStat);
            } else {
                stat.textContent = target;
            }
        };
        
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateStat();
                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statObserver.observe(stat);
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

// 服务卡片悬停效果
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// 作品卡片悬停效果
const workItems = document.querySelectorAll('.work-item');
workItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
    });
});

// 按钮悬停效果
const buttons = document.querySelectorAll('.btn, .category-btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
    });
});

// 平滑滚动到顶部
const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 显示/隐藏回到顶部按钮
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 300) {
        if (!document.querySelector('.back-to-top')) {
            const backToTop = document.createElement('button');
            backToTop.className = 'back-to-top';
            backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
            backToTop.style.position = 'fixed';
            backToTop.style.bottom = '30px';
            backToTop.style.right = '30px';
            backToTop.style.width = '50px';
            backToTop.style.height = '50px';
            backToTop.style.background = 'var(--gradient-primary)';
            backToTop.style.color = '#fff';
            backToTop.style.border = 'none';
            backToTop.style.borderRadius = '50%';
            backToTop.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
            backToTop.style.cursor = 'pointer';
            backToTop.style.zIndex = '999';
            backToTop.style.transition = 'all 0.3s ease';
            backToTop.addEventListener('click', scrollToTop);
            document.body.appendChild(backToTop);
        }
    } else {
        const backToTop = document.querySelector('.back-to-top');
        if (backToTop) {
            backToTop.remove();
        }
    }
});