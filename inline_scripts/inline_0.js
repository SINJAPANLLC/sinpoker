
    // æ£æ¥æ¯å¦ä¸ºç§»å¨è®¾å¤
    function isMobileDevice() {
      return (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
    }

    if ('serviceWorker' in navigator) {
      // console.log("Will service worker register");
      navigator.serviceWorker.register('./service-worker.js').then(function (success) {
        // console.log("service worker running");
      }).catch(function (err) {
        // console.log("worker Error:" + err);
      })
    }

    var lockScreenTips = document.getElementById('lockScreenTips');
    window.addEventListener("orientationchange", function () {
      // å¦ææ¯ç§»å¨è®¾å¤ï¼åè®¾ç½®ç»å¸å°ºå¯¸ä¸ºçªå£å¤§å°å¹¶å±ä¸­
      if (isMobileDevice() == false) {
        lockScreenTips.style.display = 'none';
        return;
      }
      if (window.orientation === 0 || window.orientation === 180) {
        lockScreenTips.style.display = 'none';
      } else {
        lockScreenTips.style.display = 'block';
      }
    });
  