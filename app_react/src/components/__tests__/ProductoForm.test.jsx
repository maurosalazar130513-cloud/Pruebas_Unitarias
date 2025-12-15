import { render, screen } from '@testing-library/react';
import ProductoForm from '../ProductoForm';

test('renderiza formulario en modo crear', () => {
  render(<ProductoForm productToEdit={null} onSaveComplete={() => {}} />);

  expect(screen.getByText('Agregar Productoo')).toBeInTheDocument();
  expect(screen.getByText('Guardar')).toBeInTheDocument();

  expect(screen.getByPlaceholderText('Nombre').value).toBe('');
  expect(screen.getByPlaceholderText('Categoría').value).toBe('');
  expect(screen.getByPlaceholderText('Precio').value).toBe('');
});