import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("pdf-signer", "routes/pdf-signer.tsx"),
] satisfies RouteConfig;
