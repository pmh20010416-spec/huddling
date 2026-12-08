-- 표 접근 허락 정리 (RLS는 그대로 켜 둔다)
-- 로그인 안 한 사람(anon): 멤버는 DB에 직접 닿지 않고 서버가 대신 처리한다(slices.md 공통 규칙). 그래서 아무 허락도 필요 없다.
revoke all on table public.groups, public.group_operators from anon;

-- 로그인한 운영자(authenticated): 표 전체 비우기(TRUNCATE)는 RLS가 막지 못하므로 허락을 뺀다. 나머지는 RLS 정책이 막는다.
revoke truncate, trigger, references on table public.groups, public.group_operators from authenticated;
