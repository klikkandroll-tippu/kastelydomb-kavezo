// 2026. december 22., 20:00 CET (Europe/Budapest, UTC+01:00).
export const CHRISTMAS_ORDER_DEADLINE = Date.parse("2026-12-22T20:00:00+01:00");
export const CHRISTMAS_ORDER_DEADLINE_LABEL = "2026. december 22. (kedd), 20:00";
export const CHRISTMAS_ORDER_CLOSED_MESSAGE = "A karácsonyi rendelési időszak lezárult. Új rendelést már nem tudunk fogadni.";

export function christmasOrderClosed(now = Date.now()) {
  return now >= CHRISTMAS_ORDER_DEADLINE;
}

export function christmasCountdown(now: number) {
  const seconds = Math.max(0, Math.ceil((CHRISTMAS_ORDER_DEADLINE - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}
