import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import UsuarioForm from '../UsuarioForm';

test('crea un usuario y llama a onSaveComplete', async () => {
  const onSaveComplete = jest.fn();

  // Mock de fetch
  const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({
    json: jest.fn().mockResolvedValue({}),
  });

  jest.spyOn(window, 'alert').mockImplementation(() => {});

  render(<UsuarioForm usuarioToEdit={null} onSaveComplete={onSaveComplete} />);

  // Llenamos el formulario
  fireEvent.change(screen.getByPlaceholderText('Nombre'), {
    target: { value: 'Juan Pérez' },
  });

  fireEvent.change(screen.getByPlaceholderText('Email'), {
    target: { value: 'juan@test.com' },
  });

  fireEvent.change(screen.getByPlaceholderText('Contraseña'), {
    target: { value: '123456' },
  });

  fireEvent.change(screen.getByPlaceholderText('Oficina'), {
    target: { value: 'Bogotá' },
  });

  fireEvent.change(screen.getByPlaceholderText('Posición'), {
    target: { value: 'Analista' },
  });

  fireEvent.change(screen.getByPlaceholderText('Salario'), {
    target: { value: '3000' },
  });

  // Enviamos el formulario
  fireEvent.click(screen.getByText('Guardar'));

  await waitFor(() => {
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/app_web/usuarios',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
    );
  });

  expect(onSaveComplete).toHaveBeenCalled();

  fetchMock.mockRestore();
});