// Node-RED settings for the Week 12 low-code build (local only).
module.exports = {
    uiHost: "127.0.0.1",          // editor, Admin API and dashboard listen on this machine only
    uiPort: 1880,
    flowFile: "flows.json",
    credentialSecret: false,      // the flow uses no credentials
    telemetry: { enabled: false, updateNotification: false },
    editorTheme: { tours: false, palette: { editable: false } },
    logging: { console: { level: "info", metrics: false, audit: false } },
    functionExternalModules: false,
    exportGlobalContextKeys: false
};
