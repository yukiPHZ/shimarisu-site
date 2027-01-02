import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const pub = path.resolve('public');

test('used-house and vacant-house pages include /work/ in header nav and zero kaitori CTA', () => {
  for (const sec of ['used-house', 'vacant-house']) {
    const dir = path.join(pub, sec);
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = ent.isDirectory() ? path.join(dir, ent.name, 'index.html') : (ent.name === 'index.html' ? path.join(dir, ent.name) : null);
      if (!f || !fs.existsSync(f)) continue;
      const html = fs.readFileSync(f, 'utf8');
      const nav = html.match(/<nav aria-label="メインナビゲーション">[\s\S]*?<\/nav>/)?.[0] || '';
      assert.ok(nav.includes('href="/work/"'), `Missing /work/ nav in ${f}`);
      if (ent.isDirectory()) {
        assert.equal(html.includes('data-kaitori-contact'), false, `Kaitori CTA leaked into general article ${f}`);
      }
    }
  }
});

test('underground-garage comparison figure from e1be009 is preserved', () => {
  const html = fs.readFileSync(path.join(pub, 'used-house/underground-garage/index.html'), 'utf8');
  assert.ok(html.includes('section-cutin.webp'));
  assert.ok(html.includes('section-builtin.webp'));
});

test('work/tools includes updated v1.0.3 OverviewRename and newly added DAKE tools + Pack', () => {
  const html = fs.readFileSync(path.join(pub, 'work/tools/index.html'), 'utf8');
  assert.ok(html.includes('v1.0.3'));
  assert.ok(!html.includes('id="pdf_overview_rename"') || !html.includes('v1.0.2'));
  for (const id of ['price_apportionment', 'price_fixedtax', 'reform_progress', 'document_cover', 'mail_attachment_extract', 'image_batch_pdf', 'dake_pack_document']) {
    assert.ok(html.includes(`id="${id}"`), `Missing ${id}`);
  }
  assert.ok(html.includes('data-market-cta-id="shimarisu_v2_lp"'));
});

test('all 9 target /work/ articles contain shimarisu_v2_lp CTA module', () => {
  for (const slug of [
    'pdf-too-large', 'contract-pdf-workflow', 'pdf-file-name-organize',
    'pdf-select-pages', 'pdf-split-every-page', 'mansion-reform-schedule',
    'month-crossing-calendar', 'building-age-check', 'contract-settlement-days',
  ]) {
    const html = fs.readFileSync(path.join(pub, 'work', slug, 'index.html'), 'utf8');
    assert.ok(html.includes('data-market-cta-id="shimarisu_v2_lp"'), slug);
  }
});
