import { render, screen } from '@testing-library/react';
import App from './App';

test('links the Atlas GIS project to its live demo', () => {
  render(<App />);
  const projectLink = screen.getByRole('link', {
    name: /open project: atlas/i,
  });
  expect(projectLink).toHaveAttribute(
    'href',
    'https://atlas-vercel-upload-eight.vercel.app/'
  );
});
