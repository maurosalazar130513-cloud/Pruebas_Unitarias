import { render, screen, fireEvent } from '@testing-library/react';
import ServicioList from '../ServicioList';

beforeEach(() => {
  global.fetch = jest.fn();
});

test('al hacer click en Editar llama a onEdit con el servicio', async () => {
  const servicio = {
    _id: '1',
    name: 'Mantenimiento',
    service_type: 'Infraestructura',
    price: 800,
  };

  global.fetch.mockResolvedValueOnce({
    json: jest.fn().mockResolvedValue([servicio]),
  });

  const onEdit = jest.fn();

  render(<ServicioList onEdit={onEdit} />);

  fireEvent.click(await screen.findByText('Editar'));

  expect(onEdit).toHaveBeenCalledWith(servicio);
});