import { render, screen } from '@testing-library/react';
import Home, { getStaticProps } from '@/pages/index';

describe('Home page', () => {
  it('renders the hero heading', () => {
    render(<Home products={[]} />);
    expect(screen.getByText(/Candy & toy collections for every gift shelf/i)).toBeInTheDocument();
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
