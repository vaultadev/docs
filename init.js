// Scalar settings for docs.vaulta.digital. Everything that would contact Scalar's own servers is
// off: no request proxy (Try it calls Vaulta directly), no telemetry, no AI agent, no MCP, no
// registry. The page's Content-Security-Policy blocks those hosts as a second line of defence.
Scalar.createApiReference("#app", {
  url: "openapi.yaml",
  // Code samples default to live. api.vaulta.digital doesn't accept browser calls (live keys stay
  // out of browsers), so Try it only works with the sandbox server picked.
  servers: [
    { url: "https://api.vaulta.digital/v1", description: "Live" },
    { url: "https://api-sandbox.vaulta.digital/v1", description: "Sandbox (Try it works here)" },
  ],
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
