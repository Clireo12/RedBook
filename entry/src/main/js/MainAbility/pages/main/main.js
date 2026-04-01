import router from '@ohos.router';
import promptAction from'@ohos.promptAction';
export default {
    data: {
        active:0,//默认为首页
        currentTab: '推荐', // 默认显示推荐页面
        default :{
            username:'无',
        },
        itemList:[{option:'首页'},
            {option:'购物'},
            {icon:'pages/images/fabu.jpg'},
            {option:'消息'},
            {option:'我'}],

    },
    //控制底部工具栏显示页面
    switchToolbar(id)
    {
        this.active=id;
    },
    // 控制发现顶部导航显示页面，setTab切换currentTab的值，并控制显示对应的内容区域
    setTab(tab) {
        this.currentTab = tab;
    },
    //点击美食页面的item跳转到详情页面
    goToDetail() {
        // 跳转到详情页面
        router.push({
            url: 'pages/meishi-detail/meishi-detail'
        });
    },
    // 退出
    cancelDialog(e) {
        promptAction.showToast({
            message: 'dialogCancel'
        })
    },
    openDialog() {
        this.$element('dialogId').show()
        promptAction.showToast({
            message: 'dialogShow'
        })
    },
    // 退出，点击确定回到登录界面
    confirmClick(e) {
        this.$element('dialogId').close()
        promptAction.showToast({
            message: 'dialogClose'
        }),
        router.push({
            url: "pages/index/index",
            params: {
                username: this.username
            }
        });
    },
};