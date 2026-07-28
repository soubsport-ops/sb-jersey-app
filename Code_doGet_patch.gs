// SB JERSEY — ใช้ doGet แบบนี้ใน Code.gs
// ALLOWALL จำเป็นสำหรับให้ PWA Shell แสดง Web App ภายใน iframe

function doGet() {
  return HtmlService.createTemplateFromFile("Index")
    .evaluate()
    .setTitle("SB JERSEY")
    .addMetaTag(
      "viewport",
      "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
    )
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
