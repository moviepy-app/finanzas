// Configuración pública de tegu. La clave "anon" de Supabase es pública:
// la seguridad la dan las reglas (RLS) de la base de datos.
window.TEGU_CONFIG = {
  url: '',        // Supabase → Project Settings → API → Project URL
  anonKey: '',    // Supabase → Project Settings → API → anon public
  google: false,  // true cuando actives "Entrar con Google"
  whatsapp: '',   // número para activar planes, ej. 595981123456
  email: ''       // correo de soporte
};
