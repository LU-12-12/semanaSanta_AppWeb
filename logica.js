// --- EL RETO TÉCNICO (Sin humanizar nombres) ---
function prepareActivities(activities) {
    if (activities.length === 0) return [];

    // El "Don de Dolores": Limpiamos duplicados con Set
    const uniqueActivities = [...new Set(activities)];
    
    // El "Orden de la Abuela": Orden ascendente numérico
    uniqueActivities.sort((a, b) => a - b);

    return uniqueActivities;
}

// Casos de prueba oficiales
const activities1 = [3, 1, 2, 3, 4, 2, 5];
const activities2 = [6, 5, 5, 5, 5];
const activities3 = [];

// --- FUNCIÓN DE LA VISIÓN (Interfaz) ---
function ejecutarPruebaVisual(num) {
    const vela = document.getElementById('la-vela');
    const outCaos = document.getElementById('output-caos');
    const outMagia = document.getElementById('output-magia');
    const sonido = document.getElementById('snd-magia');
    
    let datos = (num === 1) ? activities1 : (num === 2) ? activities2 : activities3;

    outCaos.innerText = JSON.stringify(datos);
    
    // Efecto visual de Bruno
    vela.classList.add('vela-prendida');
    if(sonido) sonido.play();

    setTimeout(() => {
        const resultado = prepareActivities(datos);
        outMagia.innerText = JSON.stringify(resultado);
        
        // ¡Lluvia de pétalos de visión!
        crearLluviaDePetalos();
        
        // Apagamos el brillo después de un rato
        setTimeout(() => vela.classList.remove('vela-prendida'), 2000);
    }, 500);
}

// Lógica de los pétalos que caen
function crearLluviaDePetalos() {
    const contenedor = document.getElementById('contenedor-petalos');
    for (let i = 0; i < 30; i++) {
        const petalo = document.createElement('div');
        petalo.className = 'petalo';
        petalo.style.left = Math.random() * 100 + 'vw';
        petalo.style.animationDuration = (Math.random() * 2 + 2) + 's';
        petalo.style.opacity = Math.random();
        document.body.appendChild(petalo);
        
        // Limpiar el DOM quitando el pétalo después de la animación
        setTimeout(() => petalo.remove(), 3000);
    }
}

// Consola para el profe
console.log("Test 1:", prepareActivities(activities1));
console.log("Test 2:", prepareActivities(activities2));
console.log("Test 3:", prepareActivities(activities3));