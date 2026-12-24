const test = require('node:test');
const assert = require('node:assert/strict');
const { restoreWindow } = require('./window.cjs');

const main = { x: 0, y: 0, width: 1920, height: 1040 };
const left = { ...main, x: -1920 };
const saved = { x: -900, y: 200, width: 553 };

test('restore on the left monitor with a 5:3 aspect ratio', () => {
  assert.deepEqual(restoreWindow(saved, [main, left]),
    { x: -900, y: 200, width: 550, height: 330 });
});
test('let Electron choose a position after unplugging a monitor', () => {
  assert.deepEqual(restoreWindow(saved, [main]), { width: 500, height: 300 });
});
test('respect minimum dimensions', () => {
  assert.deepEqual(restoreWindow({ x: 0, y: 0, width: 90 }, [main]),
    { x: 0, y: 0, width: 450, height: 270 });
});
test('ignore malformed saved settings', () => {
  assert.deepEqual(restoreWindow({}, [main]), { width: 500, height: 300 });
});
