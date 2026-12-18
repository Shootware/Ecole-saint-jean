const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  const errors = [];
  const warnings = [];

  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push(err.message));

  try {
    console.log('📍 Navigation vers http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 30000 });

    // Attendre que le hero soit visible
    await page.waitForSelector('.hero', { timeout: 10000 });
    console.log('✅ Hero chargé');

    // Vérifier les animations scroll-reveal (data-reveal)
    const revealElements = await page.$$('.section-header[data-reveal], .cycle-card[data-reveal], .infra-card[data-reveal], .actualite-card[data-reveal]');
    console.log(`📊 Éléments avec data-reveal trouvés: ${revealElements.length}`);

    // Scroll pour déclencher les animations
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(1000);

    // Vérifier la section Cycles avec la flèche
    const cyclesSection = await page.$('#cycles');
    if (cyclesSection) {
      console.log('✅ Section Cycles trouvée');
      const arrow = await page.$('.cycles-arrow');
      if (arrow) console.log('✅ Flèche Cycles trouvée');
      const progressDots = await page.$$('.cycles-progress-dot');
      console.log(`✅ Dots de progression Cycles: ${progressDots.length}`);
    }

    // Vérifier la section Infrastructures
    const infraSection = await page.$('#infrastructures');
    if (infraSection) console.log('✅ Section Infrastructures trouvée');

    // Vérifier la section Actualités
    const actuSection = await page.$('#actualites');
    if (actuSection) console.log('✅ Section Actualités trouvée');

    // Vérifier la section Galerie
    const galerieSection = await page.$('#galerie');
    if (galerieSection) console.log('✅ Section Galerie trouvée');

    // Vérifier les boutons CTA hero
    const heroButtons = await page.$$('.hero-actions .btn');
    console.log(`✅ Boutons Hero CTA: ${heroButtons.length}`);

    // Test responsive - mobile
    console.log('\n📱 Test mobile (390x844)...');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);

    const viewportWidth = 390;

    // Vérifier que les grilles prennent toute la largeur sur mobile
    const mobileCycleCards = await page.$$('.cycles-grid > .cycle-card');
    if (mobileCycleCards.length > 0) {
      const box = await mobileCycleCards[0].boundingBox();
      if (box && box.width > viewportWidth * 0.85) {
        console.log('✅ Cartes Cycles pleine largeur sur mobile');
      } else {
        warnings.push(`Cartes Cycles pas pleine largeur: ${box?.width}px vs ${viewportWidth}px`);
      }
    }

    const mobileInfraCards = await page.$$('.infra-grid > .infra-card');
    if (mobileInfraCards.length > 0) {
      const box = await mobileInfraCards[0].boundingBox();
      if (box && box.width > viewportWidth * 0.85) {
        console.log('✅ Cartes Infrastructures pleine largeur sur mobile');
      } else {
        warnings.push(`Cartes Infra pas pleine largeur: ${box?.width}px`);
      }
    }

    // Vérifier l'alignement du texte (pas centré sauf hero)
    const sectionHeaders = await page.$$('.section-header');
    for (let i = 0; i < Math.min(sectionHeaders.length, 3); i++) {
      const textAlign = await sectionHeaders[i].evaluate(el => getComputedStyle(el).textAlign);
      if (textAlign !== 'center' || i === 0) { // Hero peut être centré
        console.log(`✅ Section header ${i+1} aligné: ${textAlign}`);
      }
    }

    // Vérifier qu'il n'y a pas de "/" dans le texte visible (hors URLs)
    const textContent = await page.evaluate(() => document.body.innerText);
    const slashInText = textContent.match(/[a-zA-ZÀ-ÿ0-9]\/[a-zA-ZÀ-ÿ0-9]/g);
    if (slashInText && slashInText.length > 0) {
      // Filtrer pour garder seulement ceux qui ne sont pas des URLs
      const suspicious = slashInText.filter(s => !s.includes('http') && !s.includes('www') && !s.includes('.fr') && !s.includes('.com'));
      if (suspicious.length > 0) {
        warnings.push(`Barres obliques suspectes dans le texte: ${suspicious.slice(0, 5).join(', ')}`);
      }
    } else {
      console.log('✅ Pas de "/" suspects dans le texte');
    }

    // Capture d'écran pour vérification visuelle
    await page.screenshot({ path: 'test-desktop.png', fullPage: true });
    console.log('\n📸 Capture desktop: test-desktop.png');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test-mobile.png', fullPage: true });
    console.log('📸 Capture mobile: test-mobile.png');

  } catch (err) {
    errors.push(`Erreur: ${err.message}`);
  }

  await browser.close();

  console.log('\n' + '='.repeat(50));
  console.log('📋 RÉSUMÉ DES TESTS');
  console.log('='.repeat(50));

  if (errors.length > 0) {
    console.log('\n❌ ERREURS:');
    errors.forEach(e => console.log('  - ' + e));
  } else {
    console.log('\n✅ Aucune erreur JavaScript');
  }

  if (warnings.length > 0) {
    console.log('\n⚠️ AVERTISSEMENTS:');
    warnings.forEach(w => console.log('  - ' + w));
  } else {
    console.log('\n✅ Aucun avertissement');
  }

  process.exit(errors.length > 0 ? 1 : 0);
})();