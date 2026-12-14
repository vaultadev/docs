// Scalar settings for docs.vaulta.digital. Everything that would contact Scalar's own servers is
// off: no request proxy (Try it calls Vaulta directly), no telemetry, no AI agent, no MCP, no
// registry. The page's Content-Security-Policy blocks those hosts as a second line of defence.
Scalar.createApiReference("#app", {
  url: "openapi.yaml",
  // Try it and the code samples use the sandbox only: live keys must never be used in a browser,
  // and api.vaulta.digital doesn't accept browser calls.
  servers: [{ url: "https://api-sandbox.vaulta.digital/v1", description: "Sandbox (Try it)" }],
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
