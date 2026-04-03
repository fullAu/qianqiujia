// 颜色样板数据
const colorData = [
    {
        id: 1,
        name: '胡桃木色',
        description: '经典胡桃木纹理，沉稳大气',
        color: '#5c4033',
        category: 'wood',
        icon: 'fa-tree'
    },
    {
        id: 2,
        name: '橡木色',
        description: '天然橡木纹理，温暖自然',
        color: '#8b7355',
        category: 'wood',
        icon: 'fa-tree'
    },
    {
        id: 3,
        name: '樱桃木色',
        description: '优雅樱桃木纹，精致高贵',
        color: '#a0522d',
        category: 'wood',
        icon: 'fa-tree'
    },
    {
        id: 4,
        name: '柚木色',
        description: '珍贵柚木纹理，奢华质感',
        color: '#deb887',
        category: 'wood',
        icon: 'fa-tree'
    },
    {
        id: 5,
        name: '象牙白',
        description: '纯净象牙白，简约时尚',
        color: '#fffff0',
        category: 'white',
        icon: 'fa-snowflake'
    },
    {
        id: 6,
        name: '珍珠白',
        description: '温润珍珠白，优雅柔和',
        color: '#f8f8ff',
        category: 'white',
        icon: 'fa-snowflake'
    },
    {
        id: 7,
        name: '奶白色',
        description: '温馨奶白色，舒适温暖',
        color: '#fdf5e6',
        category: 'white',
        icon: 'fa-snowflake'
    },
    {
        id: 8,
        name: '浅灰色',
        description: '现代浅灰色，简约大方',
        color: '#d3d3d3',
        category: 'gray',
        icon: 'fa-adjust'
    },
    {
        id: 9,
        name: '深灰色',
        description: '沉稳深灰色，低调奢华',
        color: '#696969',
        category: 'gray',
        icon: 'fa-adjust'
    },
    {
        id: 10,
        name: '碳灰色',
        description: '时尚碳灰色，现代感强',
        color: '#36454f',
        category: 'gray',
        icon: 'fa-adjust'
    },
    {
        id: 11,
        name: '香槟金',
        description: '奢华香槟金，尊贵典雅',
        color: '#f7e7ce',
        category: 'custom',
        icon: 'fa-star'
    },
    {
        id: 12,
        name: '古铜色',
        description: '复古古铜色，经典永恒',
        color: '#cd7f32',
        category: 'custom',
        icon: 'fa-star'
    },
    {
        id: 13,
        name: '红木色',
        description: '传统红木色，文化底蕴',
        color: '#8b0000',
        category: 'wood',
        icon: 'fa-tree'
    },
    {
        id: 14,
        name: '银灰色',
        description: '现代银灰色，科技感强',
        color: '#c0c0c0',
        category: 'gray',
        icon: 'fa-adjust'
    },
    {
        id: 15,
        name: '玫瑰金',
        description: '浪漫玫瑰金，时尚潮流',
        color: '#b76e79',
        category: 'custom',
        icon: 'fa-star'
    }
];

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
const workCategoryIcons = {
    living: 'fa-couch',
    bedroom: 'fa-bed',
    dining: 'fa-utensils',
    study: 'fa-book'
};

const workCategoryNames = {
    living: '客厅',
    bedroom: '卧室',
    dining: '餐厅',
    study: '书房'
};

const colorCategoryNames = {
    wood: '木纹色',
    white: '白色系',
    gray: '灰色系',
    custom: '特殊色'
};

// DOM 元素
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const colorItemsContainer = document.getElementById('colorItems');
const workItemsContainer = document.getElementById('workItems');
const colorCategoryBtns = document.querySelectorAll('.color-category-btn');
const workCategoryBtns = document.querySelectorAll('.category-btn');
const contactForm = document.getElementById('contactForm');

// 当前选中的分类
let currentColorCategory = 'all';
let currentWorkCategory = 'all';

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

// 生成颜色样板HTML
const createColorItemHTML = (item) => {
    const categoryName = colorCategoryNames[item.category];
    
    return `
        <div class="color-item" data-id="${item.id}" data-category="${item.category}">
            <div class="color-sample" style="background-color: ${item.color};">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="color-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <span class="color-code">${item.color}</span>
                <div class="color-category-tag">${categoryName}</div>
            </div>
        </div>
    `;
};

// 渲染颜色样板
const renderColors = (items) => {
    if (items.length === 0) {
        colorItemsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>没有找到匹配的颜色样板</p>
            </div>
        `;
        return;
    }
    
    colorItemsContainer.innerHTML = items.map(item => createColorItemHTML(item)).join('');
};

// 筛选颜色样板
const filterColors = () => {
    let filteredItems = colorData;
    
    if (currentColorCategory !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === currentColorCategory);
    }
    
    renderColors(filteredItems);
};

// 颜色分类按钮点击事件
colorCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        colorCategoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentColorCategory = btn.dataset.category;
        filterColors();
    });
});

// 生成作品项HTML
const createWorkItemHTML = (item) => {
    const categoryIcon = workCategoryIcons[item.category];
    const categoryName = workCategoryNames[item.category];
    
    return `
        <div class="work-item" data-id="${item.id}" data-category="${item.category}">
            <div class="work-item-content">
                <div class="work-icon">
                    <i class="fas ${item.icon}"></i>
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
    
    if (currentWorkCategory !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === currentWorkCategory);
    }
    
    renderWorks(filteredItems);
};

// 作品分类按钮点击事件
workCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        workCategoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentWorkCategory = btn.dataset.category;
        filterWorks();
    });
});

// 表单提交处理
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const email = formData.get('email');
        const message = formData.get('message');
        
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
    renderColors(colorData);
    renderWorks(workData);
    
    const cards = document.querySelectorAll('.service-card, .color-item, .work-item, .contact-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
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

// 颜色样板悬停效果
const colorItems = document.querySelectorAll('.color-item');
colorItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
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
const buttons = document.querySelectorAll('.btn, .color-category-btn, .category-btn');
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