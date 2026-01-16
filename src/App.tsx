import './App.css'
import { createBrowserRouter, Link, Outlet, RouterProvider } from 'react-router'

function Home() {
  return (
    <div>
      Home
      <Link to="a">A</Link>
    </div>
  );
}

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Outlet />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'a/*',
        lazy: async () => import('./RemoteRoot')
      }
    ]
  }
])

function App() {
  return (
    <RouterProvider router={routes} />
  )
}

export default App
