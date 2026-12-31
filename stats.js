/* Visitor counter (GoatCounter: anonymous counts, no cookies).
   Page visits are counted by itself. Games call track("name") when somebody really plays.
   Your own device: open https://pekopekopuspin.com/#toggle-goatcounter once to stop counting it, and again to undo. */
(function () {
  var queue = [];
  function send(name) {
    try { window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {}
  }
  window.track = function (name) {
    // movies on CATFLIX play the game by themselves: that is not a person playing
    if (/[?&]movie=/.test(location.search)) return;
    if (window.goatcounter && window.goatcounter.count) send(name);
    else if (queue.length < 20) queue.push(name);
  };
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://pekopekopuspin.goatcounter.com/count');
  s.onload = function () { queue.splice(0).forEach(send); };
  document.head.appendChild(s);
})();
