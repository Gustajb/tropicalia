
import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://xirumccgvkwwplwrawxl.supabase.co/rest/v1/";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhpcnVtY2Nndmt3d3Bsd3Jhd3hsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwMTQzMTUsImV4cCI6MjA5NjU5MDMxNX0.aIXFMgC0oFuu3hyiNchV4sJoRvgerdDFCAj7rWFuH04";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
