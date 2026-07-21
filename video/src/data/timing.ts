export const FPS = 30;
export const sec = (seconds: number) => Math.round(seconds * FPS);

export const timing180 = {
  coldOpen: [0, 14], problem: [14, 28], reveal: [28, 40], profile: [40, 58], scan: [58, 80],
  results: [80, 102], detail: [102, 122], outlook: [122, 144], action: [144, 164], switch: [164, 174], end: [174, 180],
} as const;

export const timing60 = {
  coldOpen: [0, 7], reveal: [7, 14], profile: [14, 25], scan: [25, 37], results: [37, 47], outlookAction: [47, 56], end: [56, 60],
} as const;

export const timing30 = {
  concern: [0, 8], reveal: [8, 13], profileScan: [13, 20], matchOutlook: [20, 25], action: [25, 28], end: [28, 30],
} as const;
