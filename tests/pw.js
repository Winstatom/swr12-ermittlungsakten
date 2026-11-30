// Playwright aus der globalen Installation laden (im Container vorinstalliert).
var cp = require('child_process'), path = require('path');
module.exports = (function () {
  try { return require('playwright'); } catch (e) {
    return require(path.join(cp.execSync('npm root -g').toString().trim(), 'playwright'));
  }
})();
