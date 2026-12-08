import { createClient } from "@supabase/supabase-js";

// 브라우저에서도 써도 되는 공개 키만 사용한다. 비밀 키(SUPABASE_SECRET_KEY 등)는 여기서 쓰지 않는다.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
