// A table the code knows about and the database does not have yet (same
// story as the columns below: its SQL is run by hand).
export function isMissingTable(error: unknown) {
  if (!error || typeof error !== "object") return false;

  const { code, message } = error as { code?: unknown; message?: unknown };

  return (
    code === "42P01" ||
    code === "PGRST205" ||
    (typeof message === "string" &&
      /relation .* does not exist|could not find the table/i.test(message))
  );
}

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
