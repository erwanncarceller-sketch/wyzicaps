import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import {
  CopyShippingAddressAction,
  OpenInvoicePdfAction,
  OpenOrderTrackingAction,
  OpenPackingSlipAction,
  SendShippedEmailAction,
} from "./sanity/actions/orderActions";
import { OpenProductOnSiteAction } from "./sanity/actions/productActions";
import { dataset, projectId } from "./sanity/env";
import { productTemplates, schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  name: "default",
  title: "WyZiCaps Studio",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schema.types,
    templates: (prev) => [...prev.filter((t) => t.id !== "product"), ...productTemplates],
  },
  document: {
    actions: (prev, context) => {
      if (context.schemaType === "product") {
        return [...prev, OpenProductOnSiteAction];
      }
      if (context.schemaType === "order") {
        return [
          ...prev,
          OpenPackingSlipAction,
          CopyShippingAddressAction,
          OpenOrderTrackingAction,
          OpenInvoicePdfAction,
          SendShippedEmailAction,
        ];
      }
      return prev;
    },
  },
  plugins: [structureTool({ title: "Catalogue", structure })],
});
