// Snow and the Santa flyby run only over the holidays: 1 December up to and
// including Three Kings' Day (6 January). Set FORCE to true or false to
// override the dates (e.g. to test it in summer, or to switch it off early).
const FORCE = null;

function inSeason(date) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

export const WINTER_SEASON = FORCE ?? inSeason(new Date());
