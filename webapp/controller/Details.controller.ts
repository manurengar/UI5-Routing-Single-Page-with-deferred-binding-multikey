import History from "sap/ui/core/routing/History";
import BaseController from "./BaseController";
import UIComponent from "sap/ui/core/UIComponent";
import Router from "sap/m/routing/Router";
import Event from "sap/ui/base/Event";
import View from "sap/ui/core/mvc/View";

export default class Details extends BaseController {
  private _oRouter: Router;

  public onInit(): void | undefined {
    this._oRouter = (this.getOwnerComponent() as UIComponent).getRouter() as Router;
    const oDetailsRoute = this._oRouter.getRoute("Detail");
    oDetailsRoute.attachPatternMatched(this.onPatternMatched, this);
  }

  public onBackNav(oSource: Event): void {
    const oHistory = History.getInstance();
    const sPrevHash = oHistory.getPreviousHash();

    if (sPrevHash === undefined) {
      this._oRouter.navTo("RouteMain");
    } else {
      window.history.go(-1);
    }
  }

  // Event handler triggered once the pattern on URL matches.
  private onPatternMatched(oEvent: Event) {
    // Bind the model using the employee ID calculated on the URL
    const oArguments = (oEvent.getParameters() as any).arguments;
    // Read deferered entity set Product
    const sBindingContext = `Northwind>${decodeURIComponent(oArguments.path)}/Product`;
    (this.getView() as View).bindElement(sBindingContext);
  }
}