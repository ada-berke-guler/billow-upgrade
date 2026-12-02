export const STORAGE_KEY = "billow.subscriptions.v1";
export const STORAGE_KEY_LEGACY = "abone.subscriptions.v1";
export const EXPENSE_KEY = "billow.expenses.v1";
export const THEME_KEY = "billow.theme";
export const THEME_KEY_LEGACY = "abone.theme";
export const ACTIVE_YEAR_KEY = "billow.activeYear";
export const ACTIVE_YEAR_KEY_LEGACY = "abone.activeYear";
export const MODE_KEY = "billow.appMode";
export const MIN_YEAR = 2020;
export const MAX_YEAR = 2100;
export const BRAND_NAME = "Billow";
export const RATES_KEY = "billow.rates.v1";
export const LAST_BACKUP_KEY = "billow.lastBackup";
export const BACKUP_SNOOZE_KEY = "billow.backupSnoozeUntil";
export const BACKUP_STALE_DAYS = 30;
export const BACKUP_SNOOZE_DAYS = 7;
export const BACKUP_GRACE_DAYS = 3;
export const FIRST_DATA_KEY = "billow.firstDataAt";
export const UPCOMING_DAYS = 7;

export const CURRENCIES = ["TRY", "USD", "EUR", "GBP"];
export const CURRENCY_SYMBOLS = { TRY: "₺", USD: "$", EUR: "€", GBP: "£" };

export const MONTHS_TR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];

export const COLORS = [
  "#e06b4f",
  "#2f9e95",
  "#4a86c8",
  "#d45d7a",
  "#5b8fd4",
  "#3e9a6a",
  "#d4893a",
  "#5a9bb5",
  "#c96b4a",
  "#6a9e58",
  "#8b6bb5",
  "#2f5d8c",
  "#c45c5c",
  "#5c8a6b",
  "#b8860b",
  "#6b7280",
];

export const EXPENSE_CATEGORIES = [
  { id: "food", name: "Yemek", color: "#e06b4f" },
  { id: "transport", name: "Ulaşım", color: "#4a86c8" },
  { id: "shopping", name: "Alışveriş", color: "#8b6bb5" },
  { id: "bills", name: "Faturalar", color: "#d4893a" },
  { id: "health", name: "Sağlık", color: "#d45d7a" },
  { id: "fun", name: "Eğlence", color: "#2f9e95" },
  { id: "other", name: "Diğer", color: "#6b7280" },
];

export const INTERVALS = [1, 2, 3, 6, 12];
export const INTERVAL_LABELS = {
  1: "Her ay",
  2: "2 ayda bir",
  3: "3 ayda bir",
  6: "6 ayda bir",
  12: "Yılda bir",
};


export const THEME_ORDER = ["duotone", "duotone-dark"];
