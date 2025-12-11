import { render, screen } from '@testing-library/react';
import App from './App';

test('renders homehub brand', () => {
  render(<App />);
  const linkElement = screen.getByText(/HomeHub/i);
  expect(linkElement).toBeInTheDocument();
});
