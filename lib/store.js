/* SwR12 Ermittlungsakten – Speicher im Browser (ES5). Alles unter einem Schlüssel je Namespace. */
(function (root) {
  'use strict';

  function create(ns, storage) {
    var data = {}, available = true;
    try {
      storage = storage || root.localStorage;
      var raw = storage.getItem(ns);
      if (raw) data = JSON.parse(raw) || {};
      storage.setItem(ns + '.probe', '1');
      if (storage.removeItem) storage.removeItem(ns + '.probe');
    } catch (e) { available = false; }

    function persist() {
      if (!available) return;
      try { storage.setItem(ns, JSON.stringify(data)); } catch (e) { available = false; api.available = false; }
    }
    function clone(v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }

    var api = {
      available: available,
      get: function (key) { return clone(data[key]); },
      set: function (key, val) { data[key] = clone(val); persist(); },
      all: function () { return clone(data); },
      clear: function () { data = {}; persist(); },
      exportJSON: function () { return JSON.stringify({ ns: ns, exported: new Date().toISOString(), data: data }); },
      importJSON: function (str) {
        var obj;
        try { obj = JSON.parse(str); } catch (e) { return false; }
        if (!obj || obj.ns !== ns || typeof obj.data !== 'object') return false;
        data = obj.data; persist();
        return true;
      }
    };
    return api;
  }

  var api = { create: create };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.SW = root.SW || {}; root.SW.store = api; }
})(this);
