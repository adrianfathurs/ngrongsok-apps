"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSupabaseAdmin = void 0;
const supabase_js_1 = require("@supabase/supabase-js");
let supabaseAdmin = null;
const getSupabaseAdmin = (supabaseUrl, supabaseServiceKey) => {
    if (supabaseAdmin) {
        return supabaseAdmin;
    }
    if (!supabaseUrl || !supabaseServiceKey) {
        throw new Error('SUPABASE_URL and SUPABASE_SERVICE_KEY must be defined in environment variables');
    }
    supabaseAdmin = (0, supabase_js_1.createClient)(supabaseUrl, supabaseServiceKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    });
    return supabaseAdmin;
};
exports.getSupabaseAdmin = getSupabaseAdmin;
//# sourceMappingURL=supabase.js.map