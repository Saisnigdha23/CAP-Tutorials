sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/odata/v4/ODataModel"
], function (Controller, MessageToast, ODataModel) {
    "use strict";

    return Controller.extend("bookui.controller.View1", {

        onInit: function () {

            var oModel = new ODataModel({
                serviceUrl: "/odata/v4/bookfair/"
            });

            this.getView().setModel(oModel);
        },

        
        onAddBook: function () {
            var oModel = this.getView().getModel();

            var oPayload = {
                ID: 4,
                Title: "The Alchemist",
                Price: 500
            };
            oModel.bindList("/Books").create(oPayload);
            MessageToast.show("Book Added");
        },



        onUpdateBook: function () {
        
            var oModel = this.getView().getModel();
            var oContext = oModel.bindContext("/Books(3)");

            oContext.requestObject().then(function () {

                oContext.setProperty("Title", "Updated Book");
                oContext.setProperty("Price", 999);

                oModel.submitBatch().then(function () {
                    MessageToast.show("Book Updated");
                    }).catch(function () {
                        MessageToast.show("Update Failed");
             });
            });
          },


        onDelete : function () {
            var oContext,
                oSelected = this.byId("peopleList").getSelectedItem(),
                sUserName;
 
            if (oSelected) {
                oContext = oSelected.getBindingContext();
                sUserName = oContext.getProperty("UserName");
                oContext.delete().then(function () {
                    MessageToast.show(this._getText("deletionSuccessMessage", sUserName));
                }.bind(this), function (oError) {
                    this._setUIChanges();
                    if (oError.canceled) {
                        MessageToast.show(this._getText("deletionRestoredMessage", sUserName));
                        return;
                    }
                    MessageBox.error(oError.message + ": " + sUserName);
                }.bind(this));
                this._setUIChanges(true);
            }
        }


        
    });
});