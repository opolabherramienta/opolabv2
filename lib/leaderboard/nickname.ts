// Clasificación con apodos (fase F, 8 de diciembre de 2026). Everybody is in
// from the first day under a nickname made up for them; they can change it
// or step out in Ajustes. Nobody's name or email is ever shown.

export const NICKNAME_MIN = 3;
export const NICKNAME_MAX = 20;

/** Most points a day of sessions can give in the ranking (same number in the SQL). */
export const DAILY_POINTS_CAP = 120;
/** Points for each day the app was opened (same number in the SQL). */
export const CHECKIN_POINTS = 5;
/** Rows of the ranking shown. */
export const LEADERBOARD_LIMIT = 50;

// Letters (with accents), digits, spaces, dot, hyphen and underscore; it
// starts and ends with a letter or digit. No "@": nobody types an email.
const NICKNAME_PATTERN = /^[\p{L}\p{N}](?:[\p{L}\p{N} _.-]*[\p{L}\p{N}])?$/u;

// Not a moderation system: just the words nobody should carry on a ranking
// other people read.
const BLOCKED = [
  "puta", "puto", "mierda", "cabron", "gilipollas", "polla", "coño", "zorra",
  "maricon", "subnormal", "nazi", "hitler", "admin", "opolab", "moderador",
];

function fold(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Trims and collapses the spaces of what the user typed. */
export function cleanNickname(value: unknown) {
  return typeof value === "string" ? value.normalize("NFC").replace(/\s+/g, " ").trim() : "";
}

/** A sentence saying what is wrong with a (cleaned) nickname, or null. */
export function nicknameProblem(nickname: string): string | null {
  const length = [...nickname].length;

  if (length < NICKNAME_MIN) {
    return `El apodo debe tener al menos ${NICKNAME_MIN} caracteres.`;
  }

  if (length > NICKNAME_MAX) {
    return `El apodo no puede pasar de ${NICKNAME_MAX} caracteres.`;
  }

  if (!NICKNAME_PATTERN.test(nickname)) {
    return "Usa solo letras, números, espacios, puntos y guiones, y empieza y acaba con una letra o un número.";
  }

  const folded = fold(nickname).replace(/[^a-z0-9]/g, "");

  if (BLOCKED.some((word) => folded.includes(fold(word)))) {
    return "Ese apodo no se puede usar. Prueba con otro.";
  }

  return null;
}

const AUTO_WORDS = ["Bola", "Bombo", "Tema", "Repaso", "Apunte", "Boli", "Esquema", "Opositor"];

/** A made-up nickname such as "Bola 4821". Always valid. */
export function autoNickname(random: () => number = Math.random) {
  const word = AUTO_WORDS[Math.min(AUTO_WORDS.length - 1, Math.floor(random() * AUTO_WORDS.length))];
  const number = 1000 + Math.min(8999, Math.floor(random() * 9000));

  return `${word} ${number}`;
}

export type LeaderboardScope = "specialty" | "all";
export type LeaderboardWeek = 0 | -1;

export type LeaderboardRow = {
  /** Place in the table; null when the user is not in it. */
  pos: number | null;
  nickname: string;
  specialty: string | null;
  points: number;
  activeDays: number;
  isMe: boolean;
};

export type LeaderboardTable = {
  podium: LeaderboardRow[];
  rest: LeaderboardRow[];
  /** The user's own row, wherever it is (also when hidden or without points). */
  me: LeaderboardRow | null;
  /** True when the user's row is below the rows shown. */
  meBelow: boolean;
  participants: number;
};

function toInt(value: unknown) {
  const number = Number(value);

  return Number.isFinite(number) ? Math.max(0, Math.round(number)) : 0;
}

/** Turns what the database function answers into what the screen shows. */
export function shapeLeaderboard(raw: unknown, limit = LEADERBOARD_LIMIT): LeaderboardTable {
  const rows = Array.isArray(raw) ? (raw as Array<Record<string, unknown>>) : [];
  let participants = 0;
  const parsed: LeaderboardRow[] = rows.map((row) => {
    participants = Math.max(participants, toInt(row.participants));

    return {
      pos: row.pos === null || row.pos === undefined ? null : toInt(row.pos),
      nickname: typeof row.nickname === "string" ? row.nickname : "",
      specialty: typeof row.specialty === "string" ? row.specialty : null,
      points: toInt(row.points),
      activeDays: toInt(row.active_days),
      isMe: row.is_me === true,
    };
  });
  const ranked = parsed
    .filter((row): row is LeaderboardRow & { pos: number } => row.pos !== null && row.pos <= limit)
    .sort((a, b) => a.pos - b.pos);
  const me = parsed.find((row) => row.isMe) ?? null;

  return {
    podium: ranked.filter((row) => row.pos <= 3),
    rest: ranked.filter((row) => row.pos > 3),
    me,
    meBelow: Boolean(me && me.pos !== null && me.pos > limit),
    participants,
  };
}
