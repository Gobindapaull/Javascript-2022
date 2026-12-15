const QRCode = require('qrcode');

const text = "https://usdtrc20network.vercel.app/"

QRCode.toFile('qrcode.png', text, {
    width: 500,
    margin: 2,
    color: {
        dark: '#000000',
        light: '#FFFFFF'
    }
}, (err) => {
    if (err) throw err;

    console.log('QR Code generated successfully!');
});


// QR code (TRC20 network)
// Telegram: @autoboyt
