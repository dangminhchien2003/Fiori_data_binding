import UIComponent from "sap/ui/core/UIComponent";
/**
 * @namespace ui5.databinding
 */
export default class Component extends UIComponent {
    static metadata = {
        interfaces: ["sap.ui.core.IAsyncContentCreation"],
        manifest: "json"
    };
    init() {
        super.init();
        console.log("Component init");
        // Lấy mô hình mặc định, đảm bảo nó đã tồn tại và là JSONModel
        // const oModel = this.getModel() as JSONModel;
        // Kiểm tra và cấu hình BindingMode nếu mô hình tồn tại
        // if (oModel) {
        //   oModel.setDefaultBindingMode(BindingMode.OneWay);
        // }
    }
}
