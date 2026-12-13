import { render, screen } from '@testing-library/react';
import App from './App';

test('links the Atlas GIS project to its live demo', () => {
  render(<App />);
  const projectLink = screen.getByRole('link', {
    name: 'Atlas | Bristol Infrastructure Explorer',
  });
  expect(projectLink).toHaveAttribute(
    'href',
    'https://atlas-vercel-upload-eight.vercel.app/'
  );
});

test('links Cornerstone to its live demo', () => {
  render(<App />);
  const projectLink = screen.getByRole('link', {
    name: 'Cornerstone · Modular Street',
  });
  expect(projectLink).toHaveAttribute(
    'href',
    'https://cornerstone-woad.vercel.app/'
  );
});

test('plays the Cornerstone walkthrough without cropping the 16:9 frame', () => {
  render(<App />);
  const video = screen.getByLabelText('Cornerstone · Modular Street preview');
  expect(video.tagName).toBe('VIDEO');
  expect(video).toHaveAttribute('src', expect.stringContaining('cornerstone-demo-en'));
  expect(video).toHaveAttribute('poster', expect.stringContaining('cornerstone'));
  expect(video).toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('loop');
  expect(video.muted).toBe(true);
  expect(video).toHaveAttribute('playsinline');
  expect(video).toHaveAttribute('controls');
  expect(video).toHaveAttribute('preload', 'metadata');
  expect(video).toHaveAttribute('width', '1280');
  expect(video).toHaveAttribute('height', '720');
  expect(video).toHaveClass('aspect-video', 'object-contain', 'rounded-lg', 'w-full');
  expect(screen.getByAltText('Antinode preview').tagName).toBe('IMG');
  expect(document.querySelectorAll('video')).toHaveLength(1);
});
