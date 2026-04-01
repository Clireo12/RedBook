import hilog from '@ohos.hilog';
import formBindingData from'@ohos.app.form.formBindingData';//导入formBindingData模块，用于创建绑定数据
import formInfo from'@ohos.app.form.formInfo';//导入formInfo模块，用于获取表单信息
import formProvider from'@ohos.app.form.formProvider';//导入formProvider模块，用于提供表单数据
import dataStorage from'@ohos.data.storage';//导入dataStorage模块，用于数据存储
export default {

    onCreate(want) { //当使用方创建卡片时，会触发该函数
        console.info('FormAbility oncreate'); //输出创建信息// 提供方需要返回卡片数据绑定类
        let obj = { // 定义一个包含标题和详情的对象
            "title": "小绿书",
            "detail": "咔嚓一下"
        };
        let formData = formBindingData.createFormBindingData(obj);
        //创建表单绑定数据
        return formData; //返回创建的表单数据
    },
    // 当卡片被销毁时，会触发该函数
    onDestroy(formid) {
        console.info('FormAbility onDestroy'); //输出销毁信息
    },
    onCastToNormal(formId){// 当使用方将临时卡片转换为常态卡片时，会触发该函数
        console.info('FormAbility onCastToNormal');
    },
    onEvent(formId,message) { //若卡片支持触发事件，则需要重写该方法并实现对事件的触发
        console.info('FormAbility onEvent'); //输出事件信息
    },
    onAcquireFormState(want) { //获取表单状态
        console.info('FormAbility onAcquireFormState'); //输出获取状态信息return formInfo.FormState.READY;//返回表单状态为READY
        //输出信息
    },
    nupdate(formId)
    {//若卡片支持定时更新/定点更新/卡片使用方主动请求更新功能，则需要重写该方法以支持数据更新
        console.info('FormAbility onUpdate');//输出更新信息
        let obj={// 定义一个包含标题和详情的对象
            "title": "title0nUpdate","detail":"detailonUpdate"
        };
        let formData= formBindingData.createFormBindingData(obj);// 创建表单绑定数据
        formProvider.updateForm(formId,formData).catch((error)=> { //使用formProvider更新表单数据
            console.info('FormAbility updateForm，error:' + JSON.stringify(error)); // 若出现错误，输出错误信息
        });
    }}