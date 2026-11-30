/* Thống kê TMS – tạm gỡ theo yêu cầu (30/11/2026). Bản đầy đủ lưu ở nhánh backup-2026-11-30, khôi phục khi cần. */
(function () {
  try {
    ['tkdh-open-btn', 'tkgt-open-btn', 'tkck-open-btn', 'tktq-open-btn', 'tk-open-btn', 'tk-topbar', 'tkgeo', 'tkdh-host', 'tkpt-toast', 'tkpt-hide'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
    document.querySelectorAll('[id^="tkdh"],[id^="tkgt"],[id^="tkck"],[id^="tktq"],[id^="tkpt"],[id^="tkgeo"]').forEach(function (e) { e.remove(); });
  } catch (e) {}
})();
