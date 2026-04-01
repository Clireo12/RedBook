import router from '@ohos.router';
import { addUser } from '../userdata.js';
import { getUser } from '../userdata.js';

export default {
    data: {
        username: "",
        password: "",
        message: "" // 用于存储消息
    },

    onInit() {
        // 初始化用户名和密码
        addUser("lmp", "230200136");
    },

    Inputusername(event) {
        this.username = event.value;
    },
    Inputpassword(event) {
        this.password = event.value;
    },

    //登录
    login() {
        // 判断用户名和密码是否为空
        if (this.username === "" || this.password === "") {
            this.message = "用户名或密码不能为空"; // 更新消息
            console.log(this.message);
            return;
        }
        // 判断用户名和密码是否正确
        const storedPassword = getUser(this.username);
        if (storedPassword === this.password) {
            this.message = "登录成功"; // 更新消息
            console.log(this.message);
            // 跳转到app首页
            router.push({
                url: "pages/main/main",
                params: {
                    username: this.username
                }
            });
        } else {
            this.message = "用户名或密码错误"; // 更新消息
            console.log(this.message);
            // 清空用户名和密码
            this.username = "";
            this.password = "";
        }
    },
    //进入注册界面
    register() {
        router.push({
            url: "pages/register/register",
        });
    }
}
