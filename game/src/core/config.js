// Every tuning number in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule depends on screen size.
export const FIELD = { width: 1280, height: 720, groundY: 612 };
export const STEP = 1 / 60;
export const ROUND_TIME = 99; // seconds per round
export const WIN_ROUNDS = 2; // best of 3
export const GRAVITY = 2600; // px / s^2
export const WALK_SPEED = 300;
export const JUMP_V = 980;
export const DASH_SPEED = 720;
export const DASH_FRAMES = 12;
export const BUFFER_FRAMES = 6; // input buffer window
export const PUSH_W = 46; // pushbox half-width
export const STAGE_MIN_X = 70;
export const STAGE_MAX_X = 1210;
export const MAX_HP = 1000;
export const CHIP_RATE = 0.12; // chip damage fraction of blocked hits
export const HEAT_MAX = 100;
export const SCREENS = {
  TITLE: 'title',
  SELECT: 'select',
  PLAY: 'play',
  DRAFT: 'draft',
  PAUSED: 'paused',
  RESULT: 'result',
};
export const MODES = {
  VERSUS: 'versus',
  ARCADE: 'arcade',
  ENDLESS: 'endless',
  TRAINING: 'training',
};
export const DIFFS = ['calm', 'standard', 'hard'];
export const DIFF_LABEL = { calm: 'Calm', standard: 'Standard', hard: 'Hard' };
