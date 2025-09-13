//const fs = require('fs');
//const readable = fs.createReadStream('datos.txt', {encoding: 'utf-8'});
//readable.on('data', (chunk) => console.log('Fragmento recibido:', chunk));
//readable.on('end', () => console.log('lectura completa'));
//readable.on('error', (err) => console.log(err.message));

//const fs = require('fs');
//const writeable = fs.createWriteStream('salida.txt');
//writeable.write('este es un mensaje de prueba.\n');
//writeable.end('fin del mensaje.');
//writeable.on('finish', () => console.log('Escritura completa'));

//const fs = require('fs');const zlib = require('zlib');
//const readStream = fs.createReadStream('entrada.txt');
//const writeStream = fs.createWriteStream('entrada.txt.gz');
//const gzip = zlib.createGzip();
//readStream.pipe(gzip).pipe(writeStream);

//const fs = require('fs');
//const readable = fs.createReadStream('entrada.txt', { encoding: 'utf-8' });
//const writable = fs.createWriteStream('salida_error.txt');
//readable.on('data', (chunk) => {
//if (!writable.write(chunk)) {
//readable.pause();
//}
//});
//writable.on('drain', () => {readable.resume();}); 


const { Transform } = require('stream');
const fs = require('fs');
const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        callback(null, chunk.toString().toUpperCase());
    }
});
const readStream = fs.createReadStream('texto.txt', { encoding: 'utf-8' });

const writeStream = fs.createWriteStream('texto_mayusculas.txt');

readStream
    .pipe(transformStream)
    .pipe(writeStream)
    .on('finish', () => {
        console.log('Archivo transformado correctamente');
    });
