/* Web version: ?part=2 opens Part 2. build.sh writes a plain 1 or 2 here for each package. */
var PART_ID = /[?&]part=2\b/.test(location.search) ? 2 : 1;
