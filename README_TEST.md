Instructions to run tests:

1. Install jsdom (requires Node.js installed):

```powershell
npm install jsdom
```

2. Run the test runner:

```powershell
node test_runner.js
```

Expected output:
- Test A: measured ≈ 0.283 มม., toleranceDisplay = 0.300 มม., status PASS
- Test B: bonusTolerance = 0.200 มม., totalTolerance = 0.500 มม., toleranceDisplay = 0.500 มม., status PASS
