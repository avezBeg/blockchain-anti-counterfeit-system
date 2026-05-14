const QRCode = require("qrcode");

const generateQRCode = async (data) => {
  return QRCode.toDataURL(JSON.stringify(data), {
    errorCorrectionLevel: "H",
    type: "image/png",
    width: 300,
    margin: 1
  });
};

module.exports = { generateQRCode };
