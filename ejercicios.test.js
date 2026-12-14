// Pruebas automáticas. No las modifiques: AXIS revisa que pasen en GitHub Actions.
const test = require('node:test')
const assert = require('node:assert/strict')
const { sumarCarrito, contarVocales, esPalindromo, agruparPorTipo, validarCorreo } = require('./ejercicios')

test('1. sumarCarrito', () => {
  assert.equal(sumarCarrito([]), 0)
  assert.equal(sumarCarrito([{ nombre: 'Lápiz', precio: 1000, cantidad: 3 }]), 3000)
  assert.equal(sumarCarrito([
    { nombre: 'Cuaderno', precio: 4500, cantidad: 2 },
    { nombre: 'Borrador', precio: 800, cantidad: 1 },
  ]), 9800)
})

test('2. contarVocales', () => {
  assert.equal(contarVocales(''), 0)
  assert.equal(contarVocales('Canción'), 3)
  assert.equal(contarVocales('AEIOU aeiou'), 10)
  assert.equal(contarVocales('rítmico ÁRBOL'), 5)
  assert.equal(contarVocales('xyz'), 0)
})

test('3. esPalindromo', () => {
  assert.equal(esPalindromo('Anita lava la tina'), true)
  assert.equal(esPalindromo('Oso'), true)
  assert.equal(esPalindromo('Sé verlas al revés'), true)
  assert.equal(esPalindromo('Emprende'), false)
})

test('4. agruparPorTipo', () => {
  assert.deepEqual(agruparPorTipo([]), {})
  assert.deepEqual(agruparPorTipo([
    { nombre: 'PC-01', tipo: 'portátil' },
    { nombre: 'CAM-01', tipo: 'cámara' },
    { nombre: 'PC-02', tipo: 'portátil' },
  ]), { 'portátil': ['PC-01', 'PC-02'], 'cámara': ['CAM-01'] })
})

test('5. validarCorreo', () => {
  assert.equal(validarCorreo('ana@empresa.co'), true)
  assert.equal(validarCorreo('juan.perez@correo.com.co'), true)
  assert.equal(validarCorreo('ana@empresa'), false)
  assert.equal(validarCorreo('ana empresa@correo.com'), false)
  assert.equal(validarCorreo('ana@@correo.com'), false)
  assert.equal(validarCorreo('@correo.com'), false)
  assert.equal(validarCorreo(''), false)
})
