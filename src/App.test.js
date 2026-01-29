import { render, screen } from '@testing-library/react';
import App from './App';

test('renders user table with data', () => {
  render(<App />);
  const tableElement = screen.getByText('Visvanath');
  expect(tableElement).toBeInTheDocument();
});
