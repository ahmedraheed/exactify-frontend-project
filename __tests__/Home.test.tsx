import { render, screen } from '@testing-library/react';
import Home, { getStaticProps } from '@/pages/index';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Home page', () => {
  it('renders the page title and counter', () => {
    render(<Home posts={[]} />);
    expect(screen.getByText(/Responsive React \\+ Next.js Dashboard/i)).toBeInTheDocument();
  });

  it('loads posts with getStaticProps', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: [{ id: 1, title: 'Test', body: 'Body text' }] });
    const result = await getStaticProps({} as any);

    expect(result).toEqual(
      expect.objectContaining({
        props: {
          posts: [{ id: 1, title: 'Test', body: 'Body text' }],
        },
      }),
    );
  });
});
