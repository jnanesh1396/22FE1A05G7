import { render, screen } from '@testing-library/react';
import App from './App';

test('renders url shortener header', () => {
  render(<App />);
  const headerElement = screen.getByText(/URL Shortener/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders shorten url tab', () => {
  render(<App />);
  const tabElement = screen.getByText(/Shorten URL/i);
  expect(tabElement).toBeInTheDocument();
});