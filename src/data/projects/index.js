import { dimenso } from './dimenso.js';
import { rockse } from './rockse.js';
import { palate } from './palate.js';
import { spinsip } from './spinsip.js';
import { nextoctober } from './nextoctober.js';
import { achoti } from './achoti.js';
import { wot } from './wot.js';

// In dispatch order, the order of the stations in the home film.
// Rocksé (06) is hidden for now, per Neama: to bring it back, add `rockse` to
// this list between nextoctober and wot. Its data and assets stay in the repo.
// The home film still passes station 06 (the sign is in the video), so the
// board shows a gap at 06 until it is back.
export const projects = [dimenso, achoti, palate, spinsip, nextoctober, wot];
export const hidden = [rockse];

// Reserved dispatch numbers for projects not yet built. Add a real data
// file (see dimenso.js / rockse.js) and remove the matching entry here —
// no other code needs to change.
export const comingSoon = [];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
