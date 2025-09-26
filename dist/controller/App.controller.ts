import Controller from "sap/ui/core/mvc/Controller";
import * as mobileLibrary from "sap/m/library";
import ObjectAttribute from "sap/m/ObjectAttribute";
import Currency from "sap/ui/model/type/Currency";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Event from "sap/ui/base/Event";
import Context from "sap/ui/model/Context";
import Control from "sap/ui/core/Control";
import CustomListItem from "sap/m/CustomListItem";
import ObjectListItem from "sap/m/ObjectListItem";



/**
 * @namespace ui5.databinding.controller
 */

export default class AppController extends Controller {

  public async formatMail(sFirstName: string, sLastName: string): Promise<string> {
        const oModel = this.getView()?.getModel("i18n");

        if (!oModel) {
            // Trả về một giá trị mặc định hoặc xử lý lỗi nếu không tìm thấy mô hình
            return ""; 
        }

        // Ép kiểu và dùng 'await' để chờ Promise trả về ResourceBundle
        const oBundle: ResourceBundle = await (oModel as ResourceModel).getResourceBundle();

        return mobileLibrary.URLHelper.normalizeEmail(
            `${sFirstName}.${sLastName}@example.com`,
            oBundle.getText("mailSubject", [sFirstName]),
            oBundle.getText("mailBody")
        );
    }

  public formatStockValue(fUnitPrice: number, iStockLevel: number, sCurrCode: string): string {
    const oCurrency = new Currency();
    const formattedValue = oCurrency.formatValue([fUnitPrice * iStockLevel, sCurrCode], "string");

    // Check if formattedValue is null and return a fallback string
    if (formattedValue === null) {
        return ""; 
    }

    return formattedValue;
}

  public onItemSelected(oEvent: Event): void {
    // Ép kiểu đối tượng được trả về từ getSource() thành CustomListItem
    const oSelectedItem = oEvent.getSource() as CustomListItem; 
    
    // Bây giờ bạn có thể gọi getBindingContext() một cách an toàn
    const oContext = oSelectedItem.getBindingContext("products");

    if (oContext) {
        const sPath = oContext.getPath();
        const oProductDetailPanel = this.byId("productDetailsPanel");

        if (oProductDetailPanel) {
            oProductDetailPanel.bindElement({ path: sPath, model: "products" });
        } else {
            console.error("Product details panel not found.");
        }
    } else {
        console.error("Binding context not found for the selected item.");
    }
}

  public productListFactory(sId: string, oContext: Context): Control {
    let oUIControl: Control;

    if (oContext.getProperty("UnitsInStock") === 0 && oContext.getProperty("Discontinued")) {
        const productSimple = this.byId("productSimple");
        if (productSimple) {
            oUIControl = productSimple.clone(sId) as Control;
        } else {
            throw new Error("Control with ID 'productSimple' not found.");
        }
    } else {
        const productExtended = this.byId("productExtended");
        if (productExtended) {
            // Khai báo một biến mới và ép kiểu nó thành ObjectListItem
            const oObjectListItem = productExtended.clone(sId) as ObjectListItem; 
            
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
        } else {
            throw new Error("Control with ID 'productExtended' not found.");
        }
    }
    return oUIControl;
}
}