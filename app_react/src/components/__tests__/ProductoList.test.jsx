import { render, screen } from '@testing-library/react';
import ProductoList from '../ProductoList';

test('renderiza productos obtenidos desde la API', async () => {
  const productosMock = [
    {
      _id: '1',
      name: 'Teclado',
      product_type: 'Periféricos',
      price: 120,
    },
  ];

  jest.spyOn(global, 'fetch').mockResolvedValue({
    json: jest.fn().mockResolvedValue(productosMock),
  });

  render(<ProductoList onEdit={() => {}} />);

  expect(await screen.findByText('Teclado')).toBeInTheDocument();
  expect(screen.getByText('Periféricos')).toBeInTheDocument();
  expect(screen.getByText('120')).toBeInTheDocument();

  global.fetch.mockRestore();
});