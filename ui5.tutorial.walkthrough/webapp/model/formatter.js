sap.ui.define([], function () {
  "use strict";

  return {
    statusText: function (status) {
      const resourceBundle = this?.getOwnerComponent()?.getModel("i18n")?.getResourceBundle();
      switch (status) {
        case "01":
          return resourceBundle.getText("invoiceStatusA");
        case "02":
          return resourceBundle.getText("invoiceStatusB");
        case "03":
          return resourceBundle.getText("invoiceStatusC");
        default:
          return status;
      }
    }
  };
});
