import { createBrowserRouter } from 'react-router-dom'
import App from '@/App'
import Home from '@/pages/Home'
import PostDetails from '@/pages/PostDetails'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import Puzzles from '@/pages/Puzzles'
import Bookmarks from '@/pages/Bookmarks'
import AuthorGallery from '@/pages/AuthorGallery'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'posts/:id', element: <PostDetails /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Signup /> },
      { path: 'puzzles', element: <Puzzles /> },
      { path: 'bookmarks', element: <Bookmarks /> },
      { path: 'authors/:id', element: <AuthorGallery /> },
    ],
  },
])
