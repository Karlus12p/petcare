
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// URL principal do projeto Supabase
const SUPABASE_URL = 'https://ymqygfbxeimqyvotqrei.supabase.co';

// Chave pública do projeto
const SUPABASE_KEY = 'sb_publishable_KqRTA8A_s6Pzmwd0uq19tg_iMd0dh6S';

// Criando a conexão
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export { supabase };
