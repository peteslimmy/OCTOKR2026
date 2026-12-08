-- The presenter card shows a goal's Business Unit goal by its short number only ("BU-Goal 1"), not its wording (owner, December 2026). The report view therefore also carries the goal's code (BG-1, ADR-120).
do $$
declare v_def text; n int;
  a text := '''bu_goal'', (select jsonb_build_object(''id'', bg.id, ''title'', bg.title)';
  b text := '''bu_goal'', (select jsonb_build_object(''id'', bg.id, ''title'', bg.title, ''code'', bg.code)';
begin
  v_def := pg_get_functiondef('read_report_view_base(uuid)'::regprocedure);
  if position(b in v_def) > 0 then return; end if;
  n := (length(v_def) - length(replace(v_def, a, ''))) / length(a);
  if n < 1 then raise exception 'read_report_view_base: the bu_goal object was not found'; end if;
  execute replace(v_def, a, b);
end $$;
select lock_down_function_grants();
