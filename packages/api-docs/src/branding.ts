/**
 * NexaForge ERP Brand Assets & Swagger UI Styling
 * Mirrors apps/client/public/brand/icon-logo.svg & logo.svg so the API server
 * and Swagger UI share identical platform branding and favicon everywhere.
 */

export const NEXAFORGE_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320" fill="none">
  <rect width="320" height="320" rx="64" fill="#0F766E"/>
  <circle cx="160" cy="160" r="126" fill="rgba(255,255,255,0.08)"/>
  <circle cx="160" cy="160" r="96" fill="rgba(255,255,255,0.08)"/>
  <path d="M84 226 L160 76 L236 226 L202 226 L160 140 L118 226 Z" fill="#FFFFFF"/>
  <circle cx="160" cy="244" r="18" fill="#F59E0B"/>
</svg>`;

export const NEXAFORGE_LOGO_LIGHT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="54" viewBox="0 0 240 64" fill="none">
  <rect x="4" y="8" width="48" height="48" rx="12" fill="#FFFFFF" fill-opacity="0.16"/>
  <path d="M16 44 L28 19 L40 44 L34.5 44 L28 30 L21.5 44 Z" fill="#FFFFFF"/>
  <circle cx="28" cy="47.5" r="4" fill="#F59E0B"/>
  <text x="64" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#FFFFFF" letter-spacing="-0.5">NexaForge</text>
  <text x="65" y="51" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#CCFBF1" letter-spacing="2.2">ERP API DOCS</text>
</svg>`;

export const NEXAFORGE_FAVICON_DATA_URI = `data:image/svg+xml,${encodeURIComponent(NEXAFORGE_ICON_SVG)}`;
export const NEXAFORGE_LOGO_DATA_URI = `data:image/svg+xml,${encodeURIComponent(NEXAFORGE_LOGO_LIGHT_SVG)}`;

export const SWAGGER_CUSTOM_CSS = `
  .swagger-ui .topbar {
    background-color: #0F766E;
    padding: 10px 0;
    border-bottom: 3px solid #F59E0B;
  }
  .swagger-ui .topbar .download-url-wrapper {
    display: none;
  }
  .swagger-ui .topbar-wrapper .link img,
  .swagger-ui .topbar-wrapper .link svg {
    display: none;
  }
  .swagger-ui .topbar-wrapper .link::before {
    content: "";
    display: inline-block;
    width: 220px;
    height: 50px;
    background-image: url("${NEXAFORGE_LOGO_DATA_URI}");
    background-repeat: no-repeat;
    background-size: contain;
    background-position: left center;
  }
  .swagger-ui .info .title small.version-stamp {
    background-color: #0F766E;
  }
  .swagger-ui .btn.authorize {
    color: #0F766E;
    border-color: #0F766E;
  }
  .swagger-ui .btn.authorize svg {
    fill: #0F766E;
  }
  .swagger-ui .opblock.opblock-get {
    border-color: #0F766E;
    background: rgba(15, 118, 110, 0.04);
  }
  .swagger-ui .opblock.opblock-get .opblock-summary-method {
    background: #0F766E;
  }
`;

export const swaggerUiOptions = {
  customSiteTitle: 'NexaForge ERP — API Documentation',
  customfavIcon: '/brand/icon-logo.svg',
  customCss: SWAGGER_CUSTOM_CSS,
  swaggerOptions: {
    persistAuthorization: true,
    docExpansion: 'list',
    filter: true,
    displayRequestDuration: true,
  },
};
