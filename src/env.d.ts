/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Optional GitHub token used at build time to avoid API rate limits. */
  readonly GITHUB_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
