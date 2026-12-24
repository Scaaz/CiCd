import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import App from './App';

test('renders product column', () => {
  const { getByText } = render(<App />);
  const productColumn = getByText(/Product name/i);
  expect(productColumn).toBeInTheDocument();
});

test('loads and clears products', async () => {
  const request = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true, json: async () => [{ id: 1, productName: 'Book', price: 10 }]
  });
  try {
    const view = render(<App />);
    fireEvent.click(view.getByText('Load data'));
    expect(await view.findByText('Book')).toBeInTheDocument();
    expect(request).toHaveBeenCalledWith('/api/products');
    fireEvent.click(view.getByText('Flush data'));
    expect(view.queryByText('Book')).toBeNull();
  } finally {
    request.mockRestore();
  }
});
