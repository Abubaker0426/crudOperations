import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import PostManager from './components/PostManager';
import API from './services/api';

jest.mock('./services/api', () => ({
  __esModule: true,
  default: {
    getPosts: jest.fn(),
    createPost: jest.fn(),
    deletePost: jest.fn(),
    updatePost: jest.fn(),
  },
}));

const mockedAPI = API;

beforeEach(() => {
  jest.clearAllMocks();
});

test('allows editing an existing post', async () => {
  mockedAPI.getPosts.mockResolvedValue({
    data: [{ id: 1, title: 'Old title', body: 'Old body' }],
  });
  mockedAPI.updatePost.mockResolvedValue({
    data: { id: 1, title: 'Updated title', body: 'Updated body' },
  });

  render(<PostManager />);

  expect(await screen.findByText('Old title')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /edit/i }));

  expect(screen.getByRole('button', { name: /update post/i })).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText('Title'), {
    target: { value: 'Updated title' },
  });
  fireEvent.change(screen.getByPlaceholderText('Body'), {
    target: { value: 'Updated body' },
  });

  fireEvent.click(screen.getByRole('button', { name: /update post/i }));

  await waitFor(() => {
    expect(mockedAPI.updatePost).toHaveBeenCalledWith(1, {
      title: 'Updated title',
      body: 'Updated body',
      userId: 1,
    });
  });

  expect(await screen.findByText('Updated title')).toBeInTheDocument();
  expect(screen.getByText('Updated body')).toBeInTheDocument();
});
