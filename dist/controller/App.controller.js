import Controller from "sap/ui/core/mvc/Controller";
import * as mobileLibrary from "sap/m/library";
import ObjectAttribute from "sap/m/ObjectAttribute";
import Currency from "sap/ui/model/type/Currency";
/**
 * @namespace ui5.databinding.controller
 */
export default class AppController extends Controller {
    async formatMail(sFirstName, sLastName) {
        const oModel = this.getView()?.getModel("i18n");
        if (!oModel) {
            // Trả về một giá trị mặc định hoặc xử lý lỗi nếu không tìm thấy mô hình
            return "";
        }
        // Ép kiểu và dùng 'await' để chờ Promise trả về ResourceBundle
        const oBundle = await oModel.getResourceBundle();
        return mobileLibrary.URLHelper.normalizeEmail(`${sFirstName}.${sLastName}@example.com`, oBundle.getText("mailSubject", [sFirstName]), oBundle.getText("mailBody"));
    }
    formatStockValue(fUnitPrice, iStockLevel, sCurrCode) {
        const oCurrency = new Currency();
        const formattedValue = oCurrency.formatValue([fUnitPrice * iStockLevel, sCurrCode], "string");
        // Check if formattedValue is null and return a fallback string
        if (formattedValue === null) {
            return "";
        }
        return formattedValue;
    }
    onItemSelected(oEvent) {
        // Ép kiểu đối tượng được trả về từ getSource() thành CustomListItem
        const oSelectedItem = oEvent.getSource();
        // Bây giờ bạn có thể gọi getBindingContext() một cách an toàn
        const oContext = oSelectedItem.getBindingContext("products");
        if (oContext) {
            const sPath = oContext.getPath();
            const oProductDetailPanel = this.byId("productDetailsPanel");
            if (oProductDetailPanel) {
                oProductDetailPanel.bindElement({ path: sPath, model: "products" });
            }
            else {
                console.error("Product details panel not found.");
            }
        }
        else {
            console.error("Binding context not found for the selected item.");
        }
    }
    productListFactory(sId, oContext) {
        let oUIControl;
        if (oContext.getProperty("UnitsInStock") === 0 && oContext.getProperty("Discontinued")) {
            const productSimple = this.byId("productSimple");
            if (productSimple) {
                oUIControl = productSimple.clone(sId);
            }
            else {
                throw new Error("Control with ID 'productSimple' not found.");
            }
        }
        else {
            const productExtended = this.byId("productExtended");
            if (productExtended) {
                // Khai báo một biến mới và ép kiểu nó thành ObjectListItem
                const oObjectListItem = productExtended.clone(sId);
                if (oContext.getProperty("UnitsInStock") < 1) {
                    // Sử dụng biến mới để gọi addAttribute()
                    oObjectListItem.addAttribute(new ObjectAttribute({
                        text: {
                            path: "i18n>outOfStock"
                        }
                    }));
                }
                // Gán biến tạm thời cho biến trả về cuối cùng
                oUIControl = oObjectListItem;
            }
            else {
                throw new Error("Control with ID 'productExtended' not found.");
            }
        }
        return oUIControl;
    }
}
