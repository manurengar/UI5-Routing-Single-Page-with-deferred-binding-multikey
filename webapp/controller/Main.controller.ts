import Event from "sap/ui/base/Event";
import BaseController from "./BaseController";
import UIComponent from "sap/ui/core/UIComponent";
import StandardListItem from "sap/m/StandardListItem";
import Context from "sap/ui/model/Context";

/**
 * @namespace mrg.strada.controller
 */
export default class Main extends BaseController {
	public onInit(): void | undefined {

	}

	private onNavToDetail(oEvent: Event): void {
		let oRouter = (this.getOwnerComponent() as UIComponent).getRouter();
		// Let's retrieve the ID of the employee for use on unique Route navigation
		const oListItem = oEvent.getSource() as StandardListItem;
	  const oContext = oListItem.getBindingContext("Northwind") as Context;
		const sPath = oContext?.getPath();
		oRouter.navTo("Detail", {path: encodeURIComponent(sPath) });
	}
}
