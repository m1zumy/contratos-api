const { createClient } = require ("@supabase/supabase-js");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseroleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

module.exports = { supabase: createClient(supabaseUrl, supabaseroleKey) };


