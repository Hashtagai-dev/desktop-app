// Reference: restoring the window where the user left it. The saved position may point to a monitor that
// is no longer connected (laptop undocked) or a resolution that changed; restoring it blindly opens the app
// off-screen. The window is kept on a visible display, shrunk to fit, and centered when nothing fits.
export interface Rect { x: number; y: number; width: number; height: number }
export interface SavedWindow { bounds: Rect; maximized: boolean; displayId?: string }
export interface Display { id: string; workArea: Rect; primary: boolean }

const MIN = { width: 480, height: 360 };
const VISIBLE_MARGIN = 64;   // at least this much of the title bar must be on screen

function overlap(a: Rect, b: Rect): number {
  const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
}

function center(size: { width: number; height: number }, area: Rect): Rect {
  const width = Math.min(Math.max(size.width, MIN.width), area.width);
  const height = Math.min(Math.max(size.height, MIN.height), area.height);
  return { x: area.x + Math.round((area.width - width) / 2), y: area.y + Math.round((area.height - height) / 2), width, height };
}

export function restoreWindow(saved: SavedWindow | null, displays: Display[], defaults = { width: 1200, height: 800 }): SavedWindow {
  const primary = displays.find((d) => d.primary) ?? displays[0];
  if (!saved) return { bounds: center(defaults, primary.workArea), maximized: false, displayId: primary.id };

  // The display with the biggest overlap, else the one it was saved on, else primary.
  const best = [...displays].sort((a, b) => overlap(b.workArea, saved.bounds) - overlap(a.workArea, saved.bounds))[0];
  const display = overlap(best.workArea, saved.bounds) > 0 ? best : displays.find((d) => d.id === saved.displayId) ?? primary;
  const area = display.workArea;

  // Shrink to fit the work area, then pull it back inside so the title bar is reachable.
  const width = Math.min(Math.max(saved.bounds.width, MIN.width), area.width);
  const height = Math.min(Math.max(saved.bounds.height, MIN.height), area.height);
  let x = Math.min(Math.max(saved.bounds.x, area.x - width + VISIBLE_MARGIN), area.x + area.width - VISIBLE_MARGIN);
  let y = Math.min(Math.max(saved.bounds.y, area.y), area.y + area.height - VISIBLE_MARGIN);   // title bar never above the top

  if (overlap({ x, y, width, height }, area) < (width * height) / 4) ({ x, y } = center({ width, height }, area));
  return { bounds: { x, y, width, height }, maximized: saved.maximized, displayId: display.id };
}
