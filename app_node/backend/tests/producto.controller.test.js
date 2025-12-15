jest.mock('../models/producto', () => {
  const saveMock = jest.fn();

  const ProductoMock = jest.fn(() => ({
    save: saveMock,
  }));

  ProductoMock.find = jest.fn();
  ProductoMock.findById = jest.fn();
  ProductoMock.findByIdAndUpdate = jest.fn();
  ProductoMock.findByIdAndDelete = jest.fn();

  ProductoMock._saveMock = saveMock;

  return ProductoMock;
});

const Producto = require('../models/producto');
const productoCtrl = require('../controllers/producto.controller');

const createRes = () => ({
  json: jest.fn(),
  status: jest.fn().mockReturnThis(),
});

test('createProductos debe guardar el producto y responder mensaje', async () => {
  const req = {
    body: {
      name: 'Laptop',
      product_type: 'Tecnología',
      price: 2500,
    },
  };

  const res = createRes();

  await productoCtrl.createProductos(req, res);

  // Se crea el producto con el body
  expect(Producto).toHaveBeenCalledWith({
    name: 'Laptop',
    product_type: 'Tecnología',
    price: 2500,
  });

  // Se intenta guardar
  expect(Producto._saveMock).toHaveBeenCalledTimes(1);

  // Respuesta correcta
  expect(res.json).toHaveBeenCalledWith({
    status: 'Producto guardado',
  });
});

test('eliminarProducto debe eliminar el producto y responder mensaje', async () => {
  // Simulamos que la eliminación funciona
  Producto.findByIdAndDelete.mockResolvedValue({});

  const req = {
    params: {
      id: 'abc123',
    },
  };

  const res = {
    json: jest.fn(),
    status: jest.fn().mockReturnThis(),
  };

  await productoCtrl.eliminarProducto(req, res);

  // Verificamos que se llamó con el id correcto
  expect(Producto.findByIdAndDelete).toHaveBeenCalledWith('abc123');

  // Verificamos la respuesta
  expect(res.json).toHaveBeenCalledWith({
    status: 'Producto Eliminado',
  });
});