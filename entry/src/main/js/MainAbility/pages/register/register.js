import router from '@ohos.router';
import { addUser } from '../userdata.js';
export default {
    data: {
        username: "",
        password1: "",
        password2: "",
        message: "" // 用于存储消息
    },

    Inputusername(event) {
        this.username = event.value;
    },
    Inputpassword1(event) {
        this.password1 = event.value;
    },
    Inputpassword2(event) {
        this.password2 = event.value;
    },

    //返回登录页面
    launch()
    {
        router.back();
    },

    //注册
    register() {
        // 判断用户名和密码是否为空
        if (this.username === "" || this.password1 === ""||this.password1 === "") {
            this.message = "用户名或密码不能为空"; // 更新消息
            console.log(this.message);
            return;
        }
        // 判断用户名是否已经存在
        const isAdded = addUser(this.username, this.password1);
        if (isAdded) {
            if (this.password1!=this.password2) {
                this.message = "密码不一致"; // 更新消息
                console.log(this.message);
                return;
            }else{
                this.message = "注册成功"; // 更新消息
                console.log(this.message);
                //返回登录界面
                router.push({
                    url: "pages/index/index",
                });
            }
        } else {
            this.message = "用户名已存在"; // 更新消息
            console.log(this.message);
        }
    }
}
