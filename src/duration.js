const UNIT_SECONDS = { d: 86400, h: 3600, m: 60, s: 1 };
const UNITS = ['d', 'h', 'm', 's'];

/**
 * Parse a duration such as "1h30m" into a number of seconds.
 * Units are d, h, m and s, in either case. Each may appear once, in that order.
 */
export function parseDuration(text) {
  if (typeof text !== 'string') {
    throw new TypeError('a duration must be a string');
  }
  const match = /^(?:(\d+)d)?(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i.exec(text);
  if (text === '' || !match) {
    throw new RangeError(`not a duration: "${text}"`);
  }
  const [, d = '0', h = '0', m = '0', s = '0'] = match;
  return (
    Number(d) * UNIT_SECONDS.d +
    Number(h) * UNIT_SECONDS.h +
    Number(m) * UNIT_SECONDS.m +
    Number(s) * UNIT_SECONDS.s
  );
}

/**
 * Format a number of seconds as a duration such as "1h30m".
 * Units that are zero are left out, but zero itself is "0s".
 */
export function formatDuration(seconds) {
  if (!Number.isInteger(seconds) || seconds < 0) {
    throw new RangeError('seconds must be a whole number, zero or more');
  }
  let rest = seconds;
  let out = '';
  for (const unit of UNITS) {
    const count = Math.floor(rest / UNIT_SECONDS[unit]);
    if (count > 0) {
      out += `${count}${unit}`;
      rest -= count * UNIT_SECONDS[unit];
    }
  }
  return out || '0s';
}
