import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { currentMenuDays } from "@/lib/menu-catalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const menuTemplate = join(process.cwd(), "public", "kastelydomb-napi-menu-v7.html");
const slot = '<div id="weekRows" class="day-list">';
const dateLabel = new Intl.DateTimeFormat("hu-HU", {
  year: "numeric", month: "long", day: "numeric", weekday: "long", timeZone: "UTC",
});

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]!);
}

export async function GET() {
  const template = await readFile(menuTemplate, "utf8");
  const days = currentMenuDays();
  const content = days.length ? days.map(({ date, soup, A, B, C }) => `
    <section class="menu-preview-day">
      <h4><time datetime="${date}">${dateLabel.format(new Date(`${date}T12:00:00Z`))}</time></h4>
      <dl>
        <dt>Leves</dt><dd>${escapeHtml(soup)}</dd>
        <dt>A menü</dt><dd>${escapeHtml(A)}</dd>
        <dt>B menü</dt><dd>${escapeHtml(B || 'Ezen a napon nem elérhető')}</dd>
        <dt>C menü</dt><dd>${escapeHtml(C || 'Ezen a napon nem elérhető')}</dd>
      </dl>
    </section>`).join("") : '<p class="fineprint">Jelenleg nincs közzétett heti menü.</p>';

  const holidayNotice = days.some(({date}) => date === "2026-12-21") ? '<aside class="fineprint"><strong>Ünnepi ajánlat:</strong> december 24.: halászlé, mákos vagy diós bejgli. A december 25-i ajánlat húsleves eperlevéllel és töltött káposzta; a töltött káposztát december 24-én szállítjuk. Az ünnepi tételek rendeléséről érdeklődjön: <a href="tel:+36302644081">+36 30 264 4081</a>.</aside>' : "";
  return new Response(template.replace(slot, () => holidayNotice + slot + content), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
