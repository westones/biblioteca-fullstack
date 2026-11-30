// Prueba del slow-down: 55 peticiones seguidas y tiempo de cada una.
// Uso: con el servidor arrancado, `npm run slowdown`.

const base = process.env.BASE_URL || 'http://localhost:3000';
const total = Number(process.env.PETICIONES) || 55;
const delayAfter = Number(process.env.DELAY_AFTER) || 50;

const main = async () => {
  console.log(`GET ${base}/libros?limit=1 x${total}\n`);
  console.log('n   estado    tiempo');

  for (let i = 1; i <= total; i += 1) {
    const inicio = performance.now();
    const res = await fetch(`${base}/libros?limit=1`);
    const ms = Math.round(performance.now() - inicio);
    const aviso = i > delayAfter && ms > 800 ? '   <- slow-down' : '';
    console.log(`${String(i).padStart(2)}  ${res.status}  ${String(ms).padStart(6)} ms${aviso}`);
  }
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
