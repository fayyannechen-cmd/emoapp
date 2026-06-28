// Supabase 浏览器客户端 + 匿名会话引导。
// anon key 是为浏览器设计的公开 key,数据安全由数据库的 RLS 策略保证。
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
// 兼容新旧两种公开 key 命名:新版 publishable(sb_publishable_…)或旧版 anon
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

/** 是否已配置 Supabase(没配则页面会提示去填 .env.local) */
export const isSupabaseConfigured = Boolean(url && anonKey);

let _client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!_client) {
    _client = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return _client;
}

/**
 * 确保存在一个会话:没有就匿名登录。
 * 每个浏览器拿到一个稳定的匿名用户 id,用于 RLS 圈出自己的数据。
 * 返回当前用户 id。
 */
export async function ensureSession(): Promise<string | null> {
  const supabase = getSupabase();
  const { data } = await supabase.auth.getSession();
  if (data.session) return data.session.user.id;

  const { data: signed, error } = await supabase.auth.signInAnonymously();
  if (error) {
    console.error("[supabase] anonymous sign-in failed:", error.message);
    return null;
  }
  return signed.user?.id ?? null;
}
