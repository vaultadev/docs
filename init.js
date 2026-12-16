// Scalar settings for docs.vaulta.digital. Everything that would contact Scalar's own servers is
// off: no request proxy, no Try it, no telemetry, no AI agent, no MCP, no
// registry. The page's Content-Security-Policy blocks those hosts as a second line of defence.
Scalar.createApiReference("#app", {
  url: "openapi.yaml",
  // api.vaulta.digital doesn't accept browser calls (keys stay out of browsers), so there is no
  // Try it: the page shows curl examples to run from a server.
  servers: [{ url: "https://api.vaulta.digital/v1", description: "Live" }],
  hideTestRequestButton: true,
  hideClientButton: true,
  persistAuth: false,
  telemetry: false,
  agent: { disabled: true },
  mcp: { disabled: true },
  showDeveloperTools: "never",
  documentDownloadType: "yaml",
  hideModels: false,
  hideDarkModeToggle: false,
  defaultOpenAllTags: true,
  withDefaultFonts: false,
  theme: "none",
  layout: "modern",
  metaData: { title: "Vaulta API documentation" },
  defaultHttpClient: { targetKey: "shell", clientKey: "curl" },
});
