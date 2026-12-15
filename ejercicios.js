// Prueba de JavaScript — Practicante de desarrollo de software (DTI, Emprende Tu Carrera)
//
// Completa las 5 funciones. No cambies sus nombres ni lo que reciben.
// Para probar en tu computador:  node --test
// (necesitas Node.js 18 o superior; no hay que instalar nada más)

/**
 * 1. Total de un carrito de compras.
 * Recibe una lista de productos con { nombre, precio, cantidad } y devuelve el total (precio × cantidad).
 * Si la lista está vacía, devuelve 0.
 * Ejemplo: sumarCarrito([{ nombre: 'Lápiz', precio: 1000, cantidad: 3 }]) → 3000
 */
function sumarCarrito(items) {
  // Tu código aquí
  let total = 0;
  for (let producto of items){
    let subtotal= producto.precio * producto.cantidad;
    total = total + subtotal;
  }
  return total;
}

/**
 * 2. Contar vocales.
 * Devuelve cuántas vocales (a, e, i, o, u) tiene el texto, sin importar mayúsculas ni tildes.
 * Ejemplo: contarVocales('Canción') → 3
 */
function contarVocales(texto) {
  // Tu código aquí
  let textoLimpio = texto.toLowerCase();

  textoLimpio = textoLimpio.replace(/á/g, 'a');
  textoLimpio= textoLimpio.replace(/é/g , 'e');
  textoLimpio = textoLimpio.replace(/í/g , 'i');
  textoLimpio = textoLimpio.replace(/ó/g, 'o');
  textoLimpio = textoLimpio.replace(/ú/g , 'u');
  let contador = 0;
  const vocales='aeiou';

  for (let i = 0; i< textoLimpio.length; i++){
    let letra = textoLimpio[i];

    if(vocales.includes(letra)){
      contador = contador+ 1;
    }
  }
  return contador ;
}

/**
 * 3. ¿Es palíndromo?
 * Devuelve true si el texto se lee igual al derecho y al revés, ignorando espacios,
 * mayúsculas y tildes. Si no, devuelve false.
 * Ejemplo: esPalindromo('Anita lava la tina') → true
 */
function esPalindromo(texto) {
  // Tu código aquí

let textoLimpio= texto.toLowerCase();

  textoLimpio = textoLimpio.replace(/á/g , 'a');
  textoLimpio = textoLimpio.replace(/é/g,'e');
  textoLimpio = textoLimpio.replace(/í/g, 'i');
  textoLimpio=textoLimpio.replace(/ó/g , 'o');
  textoLimpio= textoLimpio.replace(/ú/g ,'u' );

  textoLimpio = textoLimpio.replace(/\s/g,'');

  let reverso = textoLimpio.split('').reverse().join('');

  if(textoLimpio === reverso){
    return true;
  }else{
    return false;
  }
}

/**
 * 4. Agrupar equipos por tipo.
 * Recibe una lista de equipos { nombre, tipo } y devuelve un objeto donde cada tipo
 * tiene la lista de nombres de ese tipo, en el mismo orden en que llegaron.
 * Ejemplo:
 *   agruparPorTipo([{ nombre: 'PC-01', tipo: 'portátil' }, { nombre: 'CAM-01', tipo: 'cámara' }])
 *   → { 'portátil': ['PC-01'], 'cámara': ['CAM-01'] }
 */
function agruparPorTipo(equipos) {
  // Tu código aquí
let resultado ={};

  for (let i = 0; i< equipos.length; i++){
    let equipo= equipos[i];
    let tipo = equipo.tipo;
    let nombre = equipo.nombre;

    if(resultado[tipo]){
      resultado[tipo].push(nombre);
    }else{
      resultado[tipo]= [nombre];
    }
  } 
  return resultado;
  
}
/**
 * 5. Validar un correo.
 * Devuelve true si el correo tiene esta forma: texto sin espacios, una sola @,
 * y después un dominio con al menos un punto (por ejemplo nombre@empresa.com). Si no, false.
 * Ejemplos: validarCorreo('ana@empresa.co') → true · validarCorreo('ana@empresa') → false
 */
function validarCorreo(correo) {
  // Tu código aquí

  if(correo.includes(' ')){
    return false;
  }

  let partes = correo.split('@');

  if(partes.length !==2)
{
  return false;
}

  let usuario = partes[0];
  let dominio = partes[1];

  if(usuario === ''){
  return false;
}

  if(dominio === '' || dominio.includes('.') === false){
    return false;
  }

  return true;
}

module.exports = { sumarCarrito, contarVocales, esPalindromo, agruparPorTipo, validarCorreo }
