const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Inicializamos el cliente guardando la sesión localmente
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox'] // Ideal por si después lo subís a un VPS
    }
});

// Generamos el QR en la terminal
client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('Escaneá este QR con el celular del local 📱');
});

client.on('ready', () => {
    console.log('¡El Bot de SOLtech está conectado y listo para atender pedidos!');
});

// Escuchamos los mensajes entrantes
client.on('message', async (message) => {
    const texto = message.body.toLowerCase();

    // Filtramos palabras clave de promos
    if (texto.includes('promo') || texto.includes('precio') || texto.includes('info')) {
        await message.reply('¡Hola! Gracias por escribir a SOLtech. Mirá todas las promos y servicios acá: \n\n👉 https://landing-pages-sdm.vercel.app');
    } 
    // Pequeño comando de prueba
    else if (texto === '!ping') {
        await message.reply('¡Pong! El bot está vivo.');
    }
});

client.initialize();