const players = [
 { "nombre": "Din Djarin", "rango": 349 },
  { "nombre": "Bo-Katan Kryze", "rango": 325 },
  { "nombre": "Boba Fett", "rango": 21 },
  { "nombre": "Sabine Wren", "rango": 150 },
  { "nombre": "Paz Vizsla", "rango": 482 },
  { "nombre": "The Armorer", "rango": 99 },
  { "nombre": "Tarre Vizsla", "rango": 714 }
];
// Uso de filter
const over300 = _.filter(players, player => {
  return player.rango > 300;
});