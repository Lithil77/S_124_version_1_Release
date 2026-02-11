import { GeoserverBaseURL } from "../appConfig";

export const mapLayers = [
  {
    url: GeoserverBaseURL,
    workspace: "NC_S100ws",
    layer: "S-124_Navigational_Warnings"
  },
  {
    url: GeoserverBaseURL,
    workspace: "NC_S100ws",
    layer: "S-124_NavAreas"
  }
];
