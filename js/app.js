// 主应用组件
const App = {
    template: `
        <div id="app">
            <Navbar />
            <main>
                <router-view></router-view>
            </main>
            <Footer />
        </div>
    `,
    components: {
        Navbar,
        Footer
    }
};

// 创建并挂载Vue应用
const app = Vue.createApp(App);
app.use(router);
app.mount('#app');