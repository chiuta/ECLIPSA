// Export .ics al eclipselor viitoare cu casa natală. Rulare: node tests/calendar-personal.test.mjs
import {launch, check, summary} from "./_lib.mjs";
import fs from "fs";
const {browser, page, st} = await launch({locale: "en-US", clock: "2026-10-26T10:00:00Z"});
await page.waitForTimeout(1500);
await page.selectOption("#btnLang", "en"); await page.waitForTimeout(300);
await page.fill("#bdate", "1990-05-05"); await page.fill("#btime", "08:30");
await page.fill("#lat", "44.4268"); await page.fill("#lon", "26.1025"); await page.fill("#tz", "3");
const idx = await page.evaluate(() => ALL_ECLIPSES.findIndex(e => e.d === "2027-08-02" && e.kind === "solar"));
await page.selectOption("#eclipseSelect", String(idx));
await page.click("button.btn-primary[type=submit]"); await page.waitForTimeout(800);
await page.evaluate(() => { document.getElementById("upcoming").open = true; });
check("buton .ics prezent", await page.isVisible("#upIcs"));
const [dl] = await Promise.all([page.waitForEvent("download", {timeout: 8000}), page.click("#upIcs")]);
const txt = fs.readFileSync(await dl.path(), "utf8");
check("nume fișier", dl.suggestedFilename() === "eclipsa-calendar-personal.ics", dl.suggestedFilename());
const n = (txt.match(/BEGIN:VEVENT/g) || []).length;
check("12 evenimente VEVENT", n === 12, n);
check("VCALENDAR bine format", /^BEGIN:VCALENDAR\r\n/.test(txt) && /END:VCALENDAR\r\n$/.test(txt) && /VERSION:2\.0/.test(txt));
check("evenimente de zi întreagă + UID unic", (txt.match(/DTSTART;VALUE=DATE:\d{8}/g) || []).length === 12 && new Set(txt.match(/UID:[^\r]+/g)).size === 12);
check("rândurile ≤ 75 de octeți", txt.split("\r\n").every(l => Buffer.byteLength(l) <= 75));
check("casa natală (cifră romană) în rezumat", /SUMMARY:[^\r]*(?:\b[IVX]{1,4}\b)/.test(txt.replace(/\r\n /g, "")), txt.slice(0, 600));
const rows = await page.$$eval("#upBody .up-table tbody tr", r => r.length);
check("tabel = 12 rânduri", rows === 12, rows);
for (const l of ["ro","fr","it","es","pt","de","hu","en"]) { await page.selectOption("#btnLang", l); await page.waitForTimeout(300); const b = await page.textContent("#upIcs"); check("buton " + l + ": " + b, /\.ics/.test(b) && (l === "en") === /Add to calendar/.test(b), b); }
check("fără erori, 0 cereri de rețea", st.errs.length === 0 && st.net.length === 0, st);
await browser.close(); summary();
