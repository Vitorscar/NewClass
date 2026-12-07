/* Ponto de extensão para o cliente público do Supabase.
   Configure somente URL e anon key públicas; jamais inclua service-role keys. */
window.NEWCLASS_SUPABASE = {
  getPublicConfig() {
    const cfg = window.NEWCLASS_SUPABASE_CONFIG;
    return cfg && cfg.url && cfg.anonKey ? { url: cfg.url, anonKey: cfg.anonKey } : null;
  },
  isConfigured() { return Boolean(this.getPublicConfig()); }
};
