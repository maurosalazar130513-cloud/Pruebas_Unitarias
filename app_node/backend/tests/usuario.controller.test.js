jest.mock('../models/usuario', () => {
  const saveMock = jest.fn();

  const UsuarioMock = jest.fn(() => ({
    save: saveMock,
  }));

  UsuarioMock.find = jest.fn();
  UsuarioMock.findOne = jest.fn();
  UsuarioMock.findById = jest.fn();
  UsuarioMock.findByIdAndUpdate = jest.fn();
  UsuarioMock.findByIdAndDelete = jest.fn();

  UsuarioMock._saveMock = saveMock;

  return UsuarioMock;
});

jest.mock('bcryptjs', () => ({
  compare: jest.fn(),
  hash: jest.fn(),
}));

const Usuario = require('../models/usuario');

const usuarioCtrl = require('../controllers/usuario.controller');


test('login debe responder 400 si el usuario no existe', async () => {
  // Simulamos que NO existe usuario con ese email
  Usuario.findOne.mockResolvedValue(null);

  const req = {
    body: {
      email: 'correo@prueba.com',
      password: '123456',
    },
  };

  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  };

  await usuarioCtrl.login(req, res);

  expect(Usuario.findOne).toHaveBeenCalledWith({ email: 'correo@prueba.com' });
  expect(res.status).toHaveBeenCalledWith(400);
  expect(res.json).toHaveBeenCalledWith({
    message: 'Usuario no registrado',
  });
});

test('login debe responder 401 si la contraseña es incorrecta', async () => {
  Usuario.findOne.mockResolvedValue({
    _id: '123',
    email: 'correo@prueba.com',
    password: 'hash_guardado',
  });

  const bcrypt = require('bcryptjs');
  bcrypt.compare.mockResolvedValue(false);

  const req = {
    body: {
      email: 'correo@prueba.com',
      password: 'password_erronea',
    },
  };

  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  };

  await usuarioCtrl.login(req, res);

  expect(bcrypt.compare).toHaveBeenCalledWith(
    'password_erronea',
    'hash_guardado'
  );
  expect(res.status).toHaveBeenCalledWith(401);
  expect(res.json).toHaveBeenCalledWith({
    message: 'Contraseña incorrecta',
  });
});