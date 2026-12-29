import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the app header and navigation', () => {
  render(<App />);
  expect(screen.getByText(/solar energy management/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/dashboard');
});
