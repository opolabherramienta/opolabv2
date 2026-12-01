// A column the code knows about and the database does not have yet: the SQL
// that adds it (supabase/proposals) is run by hand, so for a while the app
// must work both with and without it.
export function isMissingColumn(error: unknown) {
  if (!error || typeof error !== "object") return false;

  const { code, message } = error as { code?: unknown; message?: unknown };

  return (
    code === "42703" ||
    code === "PGRST204" ||
    (typeof message === "string" &&
      /column .* does not exist|could not find the '.*' column/i.test(message))
  );
}
