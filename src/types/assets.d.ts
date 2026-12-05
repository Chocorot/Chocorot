/** Font files imported as URLs (turbopack rule in next.config.ts). */
declare module '*.woff2' {
  const url: string;
  export default url;
}
