import { render, screen } from '@testing-library/react';
import App from './App';

test('renderiza nome, projeto em destaque e contato', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Willian\s*Rafael/);
  expect(screen.getByRole('heading', { name: 'VoxIntelligence' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Vamos conversar?' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /GitHub/ }).length).toBeGreaterThan(0);
});
