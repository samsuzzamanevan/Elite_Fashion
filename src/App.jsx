import React from 'react'
import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import Products from './Pages/Products';
import InputField from './Pages/InputField';
import Search from './Pages/Search';

function App() {


  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path='/' element={<Products/>}></Route>
        <Route path="/inputfield" element={<InputField />}></Route>
        <Route path='/search' element={<Search/>}></Route>
      </Route>
    )
  );
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
