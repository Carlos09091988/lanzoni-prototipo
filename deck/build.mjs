import { chromium } from 'playwright';
import path from 'path';
const root = path.resolve('.');
const app = 'file://' + root + '/index.html';
const deck = 'file://' + root + '/deck/index.html';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.25 });
const pg = await ctx.newPage();
const go = async (h) => { await pg.goto(app + '#' + h); await pg.waitForLoadState('networkidle'); await pg.waitForTimeout(1200); };
await go('inicio');
// estado de demonstração mais rico
await go('identidade');
await pg.click('.bc[data-id=civitas] .star'); await pg.click('.bc[data-id=omnia] .star');
await pg.waitForTimeout(800);
await pg.screenshot({ path: 'deck/shots/identidade.jpg', type: 'jpeg', quality: 86 });
for (const v of ['cliente', 'interno', 'executivo', 'mapa', 'monitoramento']) { await go(v); await pg.screenshot({ path: `deck/shots/${v}.jpg`, type: 'jpeg', quality: 86 }); }
await go('ia'); await pg.click('[data-a=ia2]'); await pg.waitForTimeout(300);
await pg.evaluate(() => window.scrollTo(0, 230)); await pg.waitForTimeout(300);
await pg.screenshot({ path: 'deck/shots/ia.jpg', type: 'jpeg', quality: 86 });
await go('whatsapp');
for (const t of ['2', '1', 'Edital PE 041/2026 exige atestado de 50% do quantitativo. Sessão dia 10/12.']) {
  await pg.fill('form[data-f=wa] input', t); await pg.press('form[data-f=wa] input', 'Enter'); await pg.waitForTimeout(500);
}
await pg.evaluate(() => { const b = document.getElementById('wab'); if (b) b.scrollTop = b.scrollHeight; window.scrollTo(0, 200); });
await pg.waitForTimeout(500);
await pg.screenshot({ path: 'deck/shots/whatsapp.jpg', type: 'jpeg', quality: 86 });
const sp = await ctx.newPage();
await sp.goto('file://' + root + '/site/index.html'); await sp.waitForLoadState('networkidle'); await sp.waitForTimeout(2000);
await sp.evaluate(() => { const c = document.getElementById('ck'); if (c) c.style.display = 'none'; });
await sp.screenshot({ path: 'deck/shots/site-novo.jpg', type: 'jpeg', quality: 86 });
try { await sp.goto('https://lanzoni.adv.br/', { timeout: 45000 }); await sp.waitForTimeout(4000); await sp.screenshot({ path: 'deck/shots/site-atual.jpg', type: 'jpeg', quality: 86 }); } catch (e) { console.log('site atual indisponível', e.message); }
const d = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await d.goto(deck); await d.waitForLoadState('networkidle'); await d.waitForTimeout(2500);
await d.pdf({ path: 'deck/Projeto-Lanzoni-Apresentacao.pdf', width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
await b.close();
console.log('ok');
