const jwt = require('jsonwebtoken');

const token = jwt.sign(
  {
    email: 'rarcea@unsa.edu.pe',
    name: 'Rober Arce',
    sub: '123456',
  },
  process.env.JWT_SECRET || 'clave-secreta',
  { expiresIn: '1h' }
);

console.log('🪪 Token generado:\n');
console.log(token);
