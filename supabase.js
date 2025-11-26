import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ppsqeqexoiuvaxosrdgk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ltaNA7nnVozoSCOcZIjg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
// import { createClient } from '@supabase/supabase-js';

// export const supabase = createClient(
//   'https://ppsqeqexoiuvaxosrdgk.supabase.co',
//   'sb_publishable_YpotEpinEWsC2dI7FIKI' // ANON KEY
// );
