import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_CONTENT, PROFILE_LINKS } from './portfolioContent';

test('bilingual EN and PT content stay structurally aligned with exact profile info', () => {
  const en = PORTFOLIO_CONTENT.en;
  const pt = PORTFOLIO_CONTENT.pt;

  assert.equal(en.orchestrator.stages.length, 4);
  assert.equal(pt.orchestrator.stages.length, 4);
  assert.equal(en.orchestrator.scenarios.length, pt.orchestrator.scenarios.length);
  assert.equal(en.projects.items.length, 3);
  assert.equal(pt.projects.items.length, 3);
  assert.equal(en.experience.items.length, 4);
  assert.equal(pt.experience.items.length, 4);
  assert.equal(en.stack.categories.length, 4);
  assert.equal(pt.stack.categories.length, 4);
  assert.equal(en.footer.educationItems.length, 3);
  assert.equal(pt.footer.educationItems.length, 3);

  assert.equal(PROFILE_LINKS.email, 'vinimanara@hotmail.com');
  assert.equal(PROFILE_LINKS.phoneDisplay, '+55 (11) 97191-9069');
  assert.equal(PROFILE_LINKS.githubUrl, 'https://github.com/vinimartins');
  assert.equal(PROFILE_LINKS.linkedinUrl, 'https://linkedin.com/in/vinimanara');
  assert.equal(PROFILE_LINKS.aeepetUrl, 'https://aeepet.com.br');
});
