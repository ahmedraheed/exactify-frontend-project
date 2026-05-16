import { render, screen } from '@testing-library/react';
import Home, { getStaticProps } from '@/pages/index';

describe('Home page', () => {
  it('renders the catalog header', () => {
    render(<Home products={[]} />);
    expect(screen.getByText(/קטלוג מוצרים/i)).toBeInTheDocument();
  });

  it('returns products via getStaticProps', async () => {
    const result = await getStaticProps({} as any);

    expect(result).toEqual(
      expect.objectContaining({
        props: expect.objectContaining({
          products: expect.any(Array),
        }),
      }),
    );
  });
});
