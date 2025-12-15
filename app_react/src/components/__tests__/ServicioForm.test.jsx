import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ServicioForm from '../ServicioForm';

beforeEach(() => {
  jest.spyOn(global, 'fetch').mockResolvedValue({
    json: jest.fn().mockResolvedValue({}),
  });

  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('envía datos al backend al crear un servicio', async () => {
  const onSaveComplete = jest.fn();

  render(<ServicioForm onSaveComplete={onSaveComplete} />);

  fireEvent.change(screen.getByPlaceholderText(/nombre/i), {
    target: { value: 'Soporte técnico' },
  });

  fireEvent.change(screen.getByPlaceholderText(/categoría/i), {
    target: { value: 'IT' },
  });

  fireEvent.change(screen.getByPlaceholderText(/precio/i), {
    target: { value: '500' },
  });

  fireEvent.click(screen.getByRole('button', { name: /guardar/i }));

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/app_web/servicios',
      expect.objectContaining({
        method: 'POST',
      })
    );
  });

  expect(onSaveComplete).toHaveBeenCalled();
});