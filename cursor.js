(function () {
  "use strict";
  var pointerPosition = null;

  function isBlue(color) {
    var match = color.match(/rgba?\(([^)]+)\)/);
    if (!match) return false;

    var channels = match[1].split(",").map(function (channel) {
      return parseFloat(channel);
    });
    return channels[0] < 80 && channels[1] < 80 && channels[2] > 180 &&
      (channels.length < 4 || channels[3] > 0);
  }

  function isOverBlue(element) {
    while (element && element.nodeType === 1) {
      if (isBlue(window.getComputedStyle(element).backgroundColor)) return true;
      element = element.parentElement;
    }
    return false;
  }

  function updateCursorAt(x, y) {
    var element = document.elementFromPoint(x, y);
    document.documentElement.classList.toggle("cursor-light", isOverBlue(element));
  }

  function updateCursor(event) {
    pointerPosition = { x: event.clientX, y: event.clientY };
    updateCursorAt(pointerPosition.x, pointerPosition.y);
  }

  document.addEventListener("pointermove", updateCursor, { passive: true });
  document.addEventListener("pointerover", updateCursor, { passive: true });
  document.addEventListener("transitionend", function (event) {
    if (event.propertyName === "background-color" && pointerPosition) {
      updateCursorAt(pointerPosition.x, pointerPosition.y);
    }
  }, true);
  document.addEventListener("pointerout", function (event) {
    if (!event.relatedTarget) {
      pointerPosition = null;
      document.documentElement.classList.remove("cursor-light");
    }
  });
})();
