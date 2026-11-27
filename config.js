/*
 * CONFIGURAÇÃO — é o ÚNICO arquivo que precisa ser editado (uma vez só).
 *
 * Onde encontrar os valores no Supabase:
 *   Project Settings > API Keys (ou "Data API")
 *     - SUPABASE_URL  -> "Project URL"  (ex.: https://abcdefgh.supabase.co)
 *     - SUPABASE_KEY  -> "Publishable key" (sb_publishable_...) ou a antiga "anon public"
 *
 * ATENÇÃO: NUNCA coloque aqui a "secret key" / "service_role".
 * A publishable/anon key é pública por natureza; a proteção está no banco.
 */
window.APP_CONFIG = {
  SUPABASE_URL: "https://cknadqepnryhoqgiekbu.supabase.co",
  SUPABASE_KEY: "sb_publishable_5yQ-FI6DtmTQDqtQ1cwlhg_mDUuRZr2",

  // Não precisa mexer daqui para baixo
  BUCKET: "campanhas",
  VERIFICAR_A_CADA_SEGUNDOS: 60,   // segurança extra, caso o tempo real caia
  RECARREGAR_DIARIAMENTE_AS: 4,    // hora em que as TVs recarregam a página (limpa memória)
  MAX_LADO_IMAGEM_PX: 2560         // imagens maiores são reduzidas no upload (economiza espaço)
};
