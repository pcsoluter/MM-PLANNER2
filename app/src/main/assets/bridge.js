(function () {
  if (window.__mmBridgeInstalled) return;
  window.__mmBridgeInstalled = true;
  var blobs = {};
  var origCreate = URL.createObjectURL;
  URL.createObjectURL = function (b) {
    var u = origCreate.call(URL, b);
    blobs[u] = b;
    return u;
  };
  var origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    var href = this.href || '';
    if (this.download && href.indexOf('blob:') === 0 && window.MMAndroid && blobs[href]) {
      var name = this.download, b = blobs[href];
      var fr = new FileReader();
      fr.onloadend = function () {
        var s = String(fr.result);
        window.MMAndroid.saveFile(name, b.type || 'application/octet-stream', s.substring(s.indexOf(',') + 1));
      };
      fr.readAsDataURL(b);
      return;
    }
    return origClick.apply(this, arguments);
  };
})();
