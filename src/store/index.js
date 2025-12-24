import { createStore } from 'vuex'

const store = createStore({
    state() {               // nơi lưu trữ dữ liệu
        return {
            isLogin: false,
            user: null,
            isLoginSCRM: false,
            userSCRM: null,
            listfanpages: null,
            showOtp: false,
            syncFb: null,
            groupPage: null,
            fbConnectedFanpage: JSON.parse(localStorage.getItem('fbConnectedFanpage')) || null
        }
    },
    mutations: {
        setIsLogin(state, isLogin) {
            state.isLogin = isLogin
        },
        setUser(state, user) {           // hàm sửa dữ liệu
            state.user = user
        },
        setListFanpages(state, listfanpages) {
            state.listfanpages = listfanpages
        },
        setIsLoginSCRM(state, isLogin) {
            state.isLoginSCRM = isLogin
        },
        setUserSCRM(state, user) {
            state.userSCRM = user
        },
        openOtp(state) {
            state.showOtp = true
        },
        closeOtp(state) {
            state.showOtp = false
        },
        setSyncFb(state, syncFb) {
            state.syncFb = syncFb
        },
        setGroupPage(state, groupPage) {
            state.groupPage = groupPage
        }
    },
    actions: {                // hàm async, gọi API 

    },
    getters: {                // xử lý dữ liệu, luôn tự cập nhật giống computed

    }
})

export default store