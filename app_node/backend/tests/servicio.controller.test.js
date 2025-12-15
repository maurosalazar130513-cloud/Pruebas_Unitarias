jest.mock('../models/servicio', () => {
  const saveMock = jest.fn();

  const ServicioMock = jest.fn(() => ({
    save: saveMock,
  }));

  ServicioMock.find = jest.fn();
  ServicioMock.findById = jest.fn();
  ServicioMock.findByIdAndUpdate = jest.fn();
  ServicioMock.findByIdAndDelete = jest.fn();

  ServicioMock._saveMock = saveMock;

  return ServicioMock;
});

const Servicio = require('../models/servicio');
const servicioCtrl = require('../controllers/servicio.controller');

const createRes = () => ({
  json: jest.fn(),
  status: jest.fn().mockReturnThis(),
});

test('eliminarServicio debe eliminar el servicio y responder mensaje', async () => {
  Servicio.findByIdAndDelete.mockResolvedValue({});

  const req = {
    params: {
      id: 'serv123',
    },
  };

  const res = createRes();

  await servicioCtrl.eliminarServicio(req, res);

  expect(Servicio.findByIdAndDelete).toHaveBeenCalledWith('serv123');

  expect(res.json).toHaveBeenCalledWith({
    status: 'Servicio Eliminado',
  });
});

test('editarServicio debe actualizar el servicio y responder mensaje', async () => {
  // Simulamos que la actualización funciona
  Servicio.findByIdAndUpdate.mockResolvedValue({});

  const req = {
    params: {
      id: 'serv123',
    },
    body: {
      name: 'Servicio actualizado',
      position: 'Técnico',
      office: 'Oficina Central',
      salary: 2000,
    },
  };

  const res = createRes();

  await servicioCtrl.editarServicio(req, res);

  // Verificamos que se llame correctamente al modelo
  expect(Servicio.findByIdAndUpdate).toHaveBeenCalledWith(
    'serv123',
    {
      $set: {
        name: 'Servicio actualizado',
        position: 'Técnico',
        office: 'Oficina Central',
        salary: 2000,
      },
    },
    { new: true }
  );

  // Verificamos la respuesta del controlador
  expect(res.json).toHaveBeenCalledWith({
    status: 'Servicio Actualizado',
  });
});