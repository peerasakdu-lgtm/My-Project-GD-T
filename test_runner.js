const fs = require('fs');
const { JSDOM } = require('jsdom');

async function runTest(caseName, inputs) {
  const html = fs.readFileSync('test_position.html', 'utf8');
  const dom = new JSDOM(html, { runScripts: 'dangerously', resources: 'usable' });
  await new Promise(resolve => dom.window.document.addEventListener('DOMContentLoaded', resolve));

  const w = dom.window;
  // set inputs
  Object.keys(inputs).forEach(id => {
    const el = w.document.getElementById(id);
    if (el) el.value = inputs[id];
  });

  // set globals if provided
  if (inputs._positionFeatureType) w.positionFeatureType = inputs._positionFeatureType;
  if (inputs._materialCondition) w.materialCondition = inputs._materialCondition;

  // run calculation
  w.calculateResult();

  // read outputs
  const measured = w.document.getElementById('measuredValue').textContent;
  const toleranceDisp = w.document.getElementById('toleranceDisplay').textContent;
  const bonus = w.document.getElementById('bonusToleranceValue').textContent;
  const totalTol = w.document.getElementById('totalToleranceValue').textContent;
  const status = w.document.getElementById('statusBadge').textContent;
  const comp = w.document.getElementById('comparisonDetails').textContent;

  console.log('\n=== ' + caseName + ' ===');
  console.log('measuredValue:', measured);
  console.log('bonusToleranceValue:', bonus);
  console.log('totalToleranceValue:', totalTol);
  console.log('toleranceDisplay:', toleranceDisp);
  console.log('status:', status);
  console.log('comparisonDetails:', comp);
}

(async () => {
  try {
    await runTest('Test A - No Bonus', {
      measX: '0.100', measY: '0.100', nominalX: '0.000', nominalY: '0.000', toleranceValue: '0.300', dActual: '0', dLimit: '0'
    });

    await runTest('Test B - With Bonus', {
      measX: '0.100', measY: '0.100', nominalX: '0.000', nominalY: '0.000', toleranceValue: '0.300', dActual: '10.20', dLimit: '10.00', _positionFeatureType: 'hole', _materialCondition: 'MMC'
    });
  } catch (e) {
    console.error('Error running tests:', e);
  }
})();