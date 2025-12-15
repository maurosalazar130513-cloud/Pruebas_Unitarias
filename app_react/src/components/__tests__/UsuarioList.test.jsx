import { render, screen } from '@testing-library/react';
import UsuarioList from '../UsuarioList';

beforeEach(() => {
  jest.spyOn(global, 'fetch').mockResolvedValue({
    json: jest.fn().mockResolvedValue([]),
  });
});

afterEach(() => {
  global.fetch.mockRestore();
});

test('muestra mensaje cuando no hay usuarios', async () => {
  render(<UsuarioList onEdit={() => {}} />);

  expect(
    await screen.findByText('No hay usuarios registrados.')
  ).toBeInTheDocument();
});