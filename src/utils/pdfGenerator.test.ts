import test from 'node:test';
import assert from 'node:assert/strict';
import { buildResumePdfBytes, getResumeFilename, getResumeLines } from './pdfGenerator';

test('PDF generator emits valid PDF 1.4 structure for EN and PT resumes', () => {
  for (const lang of ['en', 'pt'] as const) {
    const bytes = buildResumePdfBytes(lang);
    const decoded = new TextDecoder().decode(bytes);

    assert.ok(decoded.startsWith('%PDF-1.4\n'), `Expected PDF header for ${lang}`);
    assert.ok(decoded.includes('xref\n0 7\n'), `Expected xref table for ${lang}`);
    assert.ok(decoded.trimEnd().endsWith('%%EOF'), `Expected EOF marker for ${lang}`);
    assert.ok(decoded.includes('VINICIUS MANARA MARTINS'));
    assert.ok(decoded.includes('vinimanara@hotmail.com'));
  }
});

test('resume filenames and localized section headers match language', () => {
  assert.equal(getResumeFilename('en'), 'Vinicius_Manara_Martins_Resume_EN.pdf');
  assert.equal(getResumeFilename('pt'), 'Vinicius_Manara_Martins_Curriculo_PT.pdf');

  const enText = getResumeLines('en')
    .map((line) => line.text)
    .join('\n');
  const ptText = getResumeLines('pt')
    .map((line) => line.text)
    .join('\n');

  assert.ok(enText.includes('EXPERIENCE'));
  assert.ok(enText.includes('dog hotel'));
  assert.ok(enText.includes('Near-Earth Asteroids Tracker'));
  assert.ok(!enText.includes('ranked #2'));
  assert.ok(ptText.includes('EXPERIENCIA PROFISSIONAL'));
  assert.ok(ptText.includes('hotel para caes'));
  assert.ok(ptText.includes('Organization Repo Manager'));
  assert.ok(!ptText.includes('Aprendizagem de Maquina'));
});
