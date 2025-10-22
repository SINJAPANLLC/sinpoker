
    // 检查是否为移动设备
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
      // 如果是移动设备，则设置画布尺寸为窗口大小并居中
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
  