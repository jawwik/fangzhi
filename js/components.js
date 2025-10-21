// 组件：导航栏
const Navbar = {
    template: `
        <header :class="{ 'scrolled': isScrolled }">
            <div class="container">
                <nav class="navbar">
                    <router-link to="/" class="logo">森<span>标</span>纺织</router-link>
                    <button class="menu-toggle" @click="toggleMenu">
                        <i class="fas fa-bars"></i>
                    </button>
                    <ul class="nav-links" :class="{ 'active': menuActive }">
                        <li><router-link to="/" @click="closeMenu">首页</router-link></li>
                        <li><router-link to="/about" @click="closeMenu">关于我们</router-link></li>
                        <li><router-link to="/products" @click="closeMenu">产品中心</router-link></li>
                        <li><router-link to="/advantages" @click="closeMenu">服务优势</router-link></li>
                        <li><router-link to="/contact" @click="closeMenu">联系我们</router-link></li>
                    </ul>
                </nav>
            </div>
        </header>
    `,
    setup() {
        const isScrolled = Vue.ref(false);
        const menuActive = Vue.ref(false);
        
        const handleScroll = () => {
            isScrolled.value = window.scrollY > 100;
        };
        
        const toggleMenu = () => {
            menuActive.value = !menuActive.value;
        };
        
        const closeMenu = () => {
            menuActive.value = false;
        };
        
        Vue.onMounted(() => {
            window.addEventListener('scroll', handleScroll);
        });
        
        return {
            isScrolled,
            menuActive,
            toggleMenu,
            closeMenu
        };
    }
};

// 组件：首页
const Home = {
    template: `
        <div>
            <section class="hero">
                <div class="container">
                    <div class="hero-content">
                        <h1>优质纺织品，织就美好生活</h1>
                        <p>森标纺织科技有限公司专注于高品质纺织品研发与生产，提供多样化面料解决方案，满足不同客户需求</p>
                        <router-link to="/products" class="btn">探索产品</router-link>
                    </div>
                </div>
            </section>
            
            <section class="section">
                <div class="container">
                    <div class="section-title">
                        <h2>最新产品</h2>
                        <p>精选我们的优质纺织品系列</p>
                    </div>
                    <div class="product-grid">
                        <div class="product-card" v-for="product in featuredProducts" :key="product.id">
                            <div class="product-image">
                                <img :src="product.image" :alt="product.name">
                            </div>
                            <div class="product-info">
                                <h3>{{ product.name }}</h3>
                                <p>{{ product.description }}</p>
                            </div>
                        </div>
                    </div>
                    <div style="text-align: center; margin-top: 40px;">
                        <router-link to="/products" class="btn">查看全部产品</router-link>
                    </div>
                </div>
            </section>
        </div>
    `,
    setup() {
        const featuredProducts = Vue.ref([
            {
                id: 1,
                name: "优质棉纺织品",
                description: "采用优质棉花，柔软舒适，透气性好",
                image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 2,
                name: "高级丝绸面料",
                description: "光泽柔和，手感顺滑，高贵典雅",
                image: "https://images.unsplash.com/photo-1537633552985-6edf38ba1f7a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: 3,
                name: "耐用工业用布",
                description: "高强度，耐磨耐用，适用于多种工业用途",
                image: "https://images.unsplash.com/photo-1585238342024-78d90f5caa04?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            }
        ]);
        
        return {
            featuredProducts
        };
    }
};

// 组件：关于我们
const About = {
    template: `
        <section class="section">
            <div class="container">
                <div class="section-title">
                    <h2>关于我们</h2>
                    <p>森标纺织科技有限公司成立于2005年，是一家专业从事纺织品研发、生产和销售的企业</p>
                </div>
                <div class="about-content">
                    <div class="about-text">
                        <h3>专业纺织品解决方案提供商</h3>
                        <p>我们拥有先进的生产设备和技术团队，致力于为客户提供高品质的纺织品。我们的产品广泛应用于服装、家居、工业等多个领域。</p>
                        <p>公司秉承"质量第一，客户至上"的经营理念，不断引进先进技术，提升产品质量，满足市场多样化需求。</p>
                        <a href="#" class="btn">了解更多</a>
                    </div>
                    <div class="about-image">
                        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="纺织工厂">
                    </div>
                </div>
            </div>
        </section>
    `
};

// 组件：产品中心
const Products = {
    template: `
        <section class="section">
            <div class="container">
                <div class="section-title">
                    <h2>产品中心</h2>
                    <p>我们提供多样化的纺织品，满足不同行业和应用场景的需求</p>
                </div>
                <div class="product-filters">
                    <button 
                        v-for="category in categories" 
                        :key="category.id" 
                        :class="{ 'active': activeCategory === category.id }"
                        @click="filterProducts(category.id)"
                        class="filter-btn"
                    >
                        {{ category.name }}
                    </button>
                </div>
                <div class="product-grid">
                    <div class="product-card" v-for="product in filteredProducts" :key="product.id">
                        <div class="product-image">
                            <img :src="product.image" :alt="product.name">
                        </div>
                        <div class="product-info">
                            <h3>{{ product.name }}</h3>
                            <p>{{ product.description }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,
    setup() {
        const categories = Vue.ref([
            { id: 'all', name: '全部产品' },
            { id: 'cotton', name: '棉纺织品' },
            { id: 'silk', name: '丝绸面料' },
            { id: 'industrial', name: '工业用布' }
        ]);
        
        const products = Vue.ref([
            {
                id: 1,
                name: "优质棉纺织品",
                description: "采用优质棉花，柔软舒适，透气性好，适合制作各类服装和家居用品。",
                image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                category: "cotton"
            },
            {
                id: 2,
                name: "高级丝绸面料",
                description: "光泽柔和，手感顺滑，高贵典雅，适合高端服装和装饰品制作。",
                image: "https://images.unsplash.com/photo-1537633552985-6edf38ba1f7a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                category: "silk"
            },
            {
                id: 3,
                name: "耐用工业用布",
                description: "高强度，耐磨耐用，适用于过滤、包装、防护等多种工业用途。",
                image: "https://images.unsplash.com/photo-1585238342024-78d90f5caa04?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                category: "industrial"
            },
            {
                id: 4,
                name: "精梳棉面料",
                description: "经过精梳处理，纤维更整齐，面料更光滑，适合制作高档衬衫。",
                image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                category: "cotton"
            },
            {
                id: 5,
                name: "提花丝绸",
                description: "采用传统提花工艺，图案精美，适合制作旗袍和高级礼服。",
                image: "https://images.unsplash.com/photo-1519666336591-68dff04b3f0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                category: "silk"
            },
            {
                id: 6,
                name: "防火工业布",
                description: "经过特殊处理，具有防火性能，适用于高温工作环境。",
                image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                category: "industrial"
            }
        ]);
        
        const activeCategory = Vue.ref('all');
        const filteredProducts = Vue.ref(products.value);
        
        const filterProducts = (categoryId) => {
            activeCategory.value = categoryId;
            if (categoryId === 'all') {
                filteredProducts.value = products.value;
            } else {
                filteredProducts.value = products.value.filter(product => product.category === categoryId);
            }
        };
        
        return {
            categories,
            products,
            activeCategory,
            filteredProducts,
            filterProducts
        };
    }
};

// 组件：服务优势
const Advantages = {
    template: `
        <section class="section advantages-section">
            <div class="container">
                <div class="section-title">
                    <h2>服务优势</h2>
                    <p>我们致力于为客户提供最优质的产品和服务</p>
                </div>
                <div class="advantages-grid">
                    <div class="advantage-item" v-for="advantage in advantages" :key="advantage.id">
                        <div class="advantage-icon">
                            <i :class="advantage.icon"></i>
                        </div>
                        <h3>{{ advantage.title }}</h3>
                        <p>{{ advantage.description }}</p>
                    </div>
                </div>
            </div>
        </section>
    `,
    setup() {
        const advantages = Vue.ref([
            {
                id: 1,
                icon: "fas fa-award",
                title: "品质保证",
                description: "严格的质量控制体系，确保每一件产品都符合高标准要求。"
            },
            {
                id: 2,
                icon: "fas fa-shipping-fast",
                title: "快速交付",
                description: "高效的供应链管理，确保订单按时交付，满足客户紧急需求。"
            },
            {
                id: 3,
                icon: "fas fa-cogs",
                title: "定制服务",
                description: "根据客户需求提供个性化定制方案，满足特殊应用场景。"
            },
            {
                id: 4,
                icon: "fas fa-headset",
                title: "专业支持",
                description: "专业团队提供技术咨询和售后服务，解决客户使用中的问题。"
            }
        ]);
        
        return {
            advantages
        };
    }
};

// 组件：联系我们
const Contact = {
    template: `
        <section class="section">
            <div class="container">
                <div class="section-title">
                    <h2>联系我们</h2>
                    <p>如有任何问题或需求，请随时与我们联系</p>
                </div>
                <div class="contact-content">
                    <div class="contact-info">
                        <h3>联系信息</h3>
                        <p><i class="fas fa-map-marker-alt"></i> 地址：浙江省绍兴市上虞区丰惠镇陈夏谢村</p>
                        <p><i class="fas fa-phone"></i> 电话：13989570381</p>
                        <p><i class="fas fa-envelope"></i> 邮箱：dxf533320@163.com</p>
                        <p><i class="fas fa-clock"></i> 工作时间：周一至周五 8:30-17:30</p>
                    </div>
                    <div class="contact-form">
                        <form @submit.prevent="submitForm">
                            <div class="form-group">
                                <label for="name">姓名</label>
                                <input type="text" id="name" v-model="form.name" required>
                            </div>
                            <div class="form-group">
                                <label for="email">邮箱</label>
                                <input type="email" id="email" v-model="form.email" required>
                            </div>
                            <div class="form-group">
                                <label for="message">留言</label>
                                <textarea id="message" v-model="form.message" required></textarea>
                            </div>
                            <button type="submit" class="btn">发送消息</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    `,
    setup() {
        const form = Vue.ref({
            name: '',
            email: '',
            message: ''
        });
        
        const submitForm = () => {
            // 这里可以添加表单提交逻辑
            alert('感谢您的留言！我们会尽快与您联系。');
            form.value = { name: '', email: '', message: '' };
        };
        
        return {
            form,
            submitForm
        };
    }
};

// 组件：页脚
const Footer = {
    template: `
        <footer>
            <div class="container">
                <div class="footer-content">
                    <div class="footer-column">
                        <h3>森标纺织科技有限公司</h3>
                        <p>专业纺织品解决方案提供商，致力于为客户提供高品质产品和服务。</p>
                        <div class="social-links">
                            <a href="#"><i class="fab fa-weixin"></i></a>
                            <a href="#"><i class="fab fa-weibo"></i></a>
                            <a href="#"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div class="footer-column">
                        <h3>快速链接</h3>
                        <ul>
                            <li><router-link to="/">首页</router-link></li>
                            <li><router-link to="/about">关于我们</router-link></li>
                            <li><router-link to="/products">产品中心</router-link></li>
                            <li><router-link to="/advantages">服务优势</router-link></li>
                            <li><router-link to="/contact">联系我们</router-link></li>
                        </ul>
                    </div>
                    <div class="footer-column">
                        <h3>产品类别</h3>
                        <ul>
                            <li><a href="#">棉纺织品</a></li>
                            <li><a href="#">丝绸面料</a></li>
                            <li><a href="#">工业用布</a></li>
                            <li><a href="#">家居纺织品</a></li>
                            <li><a href="#">特种面料</a></li>
                        </ul>
                    </div>
                </div>
                <div class="copyright">
                    <p>&copy; 2015 森标纺织科技有限公司 版权所有</p>
                </div>
            </div>
        </footer>
    `
};