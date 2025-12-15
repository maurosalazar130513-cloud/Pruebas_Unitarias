import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Login from '../LoginUsuarios';

beforeEach(() => {
  global.fetch = jest.fn();
  jest.spyOn(window, 'alert').mockImplementation(() => {});
  jest.spyOn(Storage.prototype, 'setItem');
});

afterEach(() => {
  jest.clearAllMocks();
});

test('login exitoso guarda token y llama a onLogin', async () => {
  const fakeToken = 'token-123';
  const onLogin = jest.fn();

  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: jest.fn().mockResolvedValue({ token: fakeToken }),
  });

  render(<Login onLogin={onLogin} />);

  fireEvent.change(screen.getByPlaceholderText('Correo'), {
    target: { value: 'test@test.com' },
  });

  fireEvent.change(screen.getByPlaceholderText('Contraseña'), {
    target: { value: '123456' },
  });

  fireEvent.click(screen.getByText('Ingresar'));

  await waitFor(() => {
    expect(localStorage.setItem).toHaveBeenCalledWith('token', fakeToken);
    expect(onLogin).toHaveBeenCalledWith(fakeToken);
    expect(window.alert).toHaveBeenCalledWith('Login exitoso');
  });
});

test('login fallido muestra mensaje de error', async () => {
  const onLogin = jest.fn();

  global.fetch.mockResolvedValueOnce({
    ok: false,
    json: jest.fn().mockResolvedValue({ message: 'Credenciales inválidas' }),
  });

  render(<Login onLogin={onLogin} />);

  fireEvent.change(screen.getByPlaceholderText('Correo'), {
    target: { value: 'bad@test.com' },
  });

  fireEvent.change(screen.getByPlaceholderText('Contraseña'), {
    target: { value: 'wrong' },
  });

  fireEvent.click(screen.getByText('Ingresar'));

  await waitFor(() => {
    expect(window.alert).toHaveBeenCalledWith('Credenciales inválidas');
    expect(onLogin).not.toHaveBeenCalled();
    expect(localStorage.setItem).not.toHaveBeenCalled();
  });
});
