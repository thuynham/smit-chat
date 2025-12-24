import './assets/main.css'
import './controllers/global'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
// import axios from 'axios'

const url_dashboard = "https://dashboard." + location.hostname.split(".").slice(-2).join(".")
//location.hostname: host name hiện tại vd: app.example.com
//split(".") tách chuỗi thành mảng
//slice(-2) lấy 2 phần tử cuối cùng: ["example", "com"]
//join(".") nối mảng thành chuỗi: "example.com"
// cuối cùng sẽ có url_dashboard: "https://dashboard.example.com"
const app = createApp(App)
app.use(router).use(store)

app.config.globalProperties.$conversationApi = async () => {
    const res = await window.api({
        url: "/scrm/chat/conversations",
        method: "GET",
        auth: localStorage.getItem("access_token"),
    });
    return res;
};

router.beforeEach(async (to, from, next) => {    //beforeEach: trước khi user vào bất kỳ route nào
    //to: route sắp đi tới
    //from: route hiện tại
    //next: function do vue cung cấp để cho phép user vào route đó
    //next(false): hủy việc chuyển router, user vẫn ở route cũ
    //next("/route"): chuyển router đến route khác
    let res = await window.api({             //window.api: hàm gọi api trả về thông tin user
        //res: response trả về từ api, ở đây là obj kiểu {isLogin: true, user: {...}} 
        url: "/public/authentication",       // url: đường dẫn api app gọi
        method: "GET",                      //method: GET(lấy dữ liệu), POST(Gửi dữ liệu), PUT(update), DELETE(xóa)
    });

    // res = {
    //     "isLogin": true,
    //     "user": {
    //         "name": "Khoa Đăng",
    //         "role": "admin",
    //         "balance": 0,
    //         "isAffiliater": false,
    //         "created_at": "2023-04-24T10:54:22.401Z",
    //         "gate_status_temp": 2,
    //         "is_not_vietnamese": false,
    //         "is_set_password": true,
    //         "email": "dangkhoa.tech@smit.vn",
    //         "email_verified": true,
    //         "language": "vi",
    //         "phone_number": "+849*****575",
    //         "phone_country": "+84",
    //         "phone_verified": true,
    //         "phone_verify_from": null,
    //         "usd_exchange_rate": 21500,
    //         "is_vietnamese": true,
    //         "is_same_vietnam": false,
    //         "is_two_factor_enabled": true
    //     },

    // }

    if (!res.isLogin) {
        localStorage.setItem("referer", location.href)      // referer: key, location.href: value , lưu giá trị location.href(URL hiện tại user muốn vào) vào biến referer trong localStorage
        location.href = url_dashboard + "/signin?referer=" + encodeURIComponent(location.href)
        return false
    }
    store.commit("setUser", res.user); // lưu thông tin user vào store
    store.commit("setIsLogin", res.isLogin);
    localStorage.removeItem("referer")  // xóa referer trong localStorage vì không cần nữa
    const token = localStorage.getItem("access_token")

    let auth_crm = await window.api({
        url: "/scrm/public/authentication",
        method: "GET",
        auth: token
    });
    store.commit("setIsLoginSCRM", auth_crm.isLogin);
    store.commit("setUserSCRM", auth_crm.user);

    if (auth_crm.isLogin === false && auth_crm.user.is_can_access_site === true && auth_crm.user.is_two_factor_enabled === true) {
        if (to.path !== '/otp') {
            return next("/otp")
        }
    } else if (auth_crm.isLogin === true && to.path === '/otp') {
        return next("/connect")
    }

    next()
})

router.isReady().then(() => {
    app.mount('#app')
})



