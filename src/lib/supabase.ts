// src/lib/supabase.ts
// Only imported by the lazily loaded admin page, so visitors never download supabase-js.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const supabase: SupabaseClient | null =
    url && publishableKey ? createClient(url, publishableKey) : null;

export interface ContactMessage {
    id: string;
    created_at: string;
    name: string;
    email: string;
    message: string;
    read_at: string | null;
    replied_at: string | null;
    contact_replies: ContactReply[];
}

export interface ContactReply {
    id: string;
    created_at: string;
    subject: string;
    body: string;
}
