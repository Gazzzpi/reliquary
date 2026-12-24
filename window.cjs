// Standalone adaptation of RELIQUARY's Electron window restoration.
const defaults = { width: 500, height: 300 };

function restoreWindow(saved, workAreas) {
  if (!saved || ![saved.x, saved.y, saved.width].every(Number.isFinite)) {
    return { ...defaults };
  }
  const { x, y } = saved;
  const visible = workAreas.some(area =>
    x >= area.x && y >= area.y &&
    x < area.x + area.width - 80 && y < area.y + area.height - 40
  );
  if (!visible) return { ...defaults };
  const width = Math.max(450, Math.round(saved.width / 10) * 10);
  return { x, y, width, height: Math.round(width * 3 / 5) };
}

module.exports = { restoreWindow };
