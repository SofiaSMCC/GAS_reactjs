/*
.evaluate() - procesa la plantilla HTML y detecta errores antes de enviarla al navegador
*/

const doGet = () =>
  HtmlService.createTemplateFromFile("frontend/index")
    .evaluate()
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .setSandboxMode(HtmlService.SandboxMode.IFRAME)
    .addMetaTag(
      "viewport",
      'width=device-width,user-scalable=no,initial-scale=1,maximum-scale=1,minimum-scale=1"'
    )
    .setTitle("Proyecto GAS")
    .setFaviconUrl("https://image.flaticon.com/icons/png/512/953/953720.png");

const include = (ruta) =>
  HtmlService.createHtmlOutputFromFile(ruta).getContent();