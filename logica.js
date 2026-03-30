/**
 * Función: prepareActivities
 * Recibe un arreglo de números, elimina duplicados y ordena de forma ascendente.
 * * Mi lógica:
 * 1. Usé 'new Set' porque es como el don de Dolores: atrapa los duplicados al instante.
 * 2. El 'sort((a, b) => a - b)' asegura que el orden sea numérico (del 1 al infinito) 
 * y no por texto, para que la Abuela Alma no se enoje con el desorden.
 */
function prepareActivities(activities) {
    // Si no hay nada en la lista, regresamos el vacío (como Bruno desapareciendo)
    if (activities.length === 0) {
        return [];
    }

    // Quitamos duplicados con Set y ordenamos de menor a mayor
    const uniqueActivities = [...new Set(activities)];
    uniqueActivities.sort((a, b) => a - b);

    return uniqueActivities;
}

// --- Pruebas oficiales del Reto ---
const activities1 = [3, 1, 2, 3, 4, 2, 5];
const plannedActivities1 = prepareActivities(activities1);
console.log(plannedActivities1); // [1, 2, 3, 4, 5]

const activities2 = [6, 5, 5, 5, 5];
const plannedActivities2 = prepareActivities(activities2);
console.log(plannedActivities2); // [5, 6]

const activities3 = [];
const plannedActivities3 = prepareActivities(activities3);
console.log(plannedActivities3); // []

// --- Función para la interfaz de la Casita ---
function ejecutarPruebaVisual(num) {
    const vela = document.getElementById('la-vela');
    const outCaos = document.getElementById('output-caos');
    const outMagia = document.getElementById('output-magia');
    const sound = document.getElementById('snd-magia');
    
    let testData = [];
    if (num === 1) testData = activities1;
    else if (num === 2) testData = activities2;
    else testData = activities3;

    outCaos.innerText = JSON.stringify(testData);
    
    // Animación de la vela
    vela.classList.remove('vela-prendida');
    void vela.offsetWidth; 
    vela.classList.add('vela-prendida');
    if(sound) sound.play();

    setTimeout(() => {
        const result = prepareActivities(testData);
        outMagia.innerText = JSON.stringify(result);
    }, 400);
}