import { Route, Routes } from "react-router-dom";
import Categorias from "./components/product/Categories";
import ProductoDetalle from "./components/product/ProductDetail"; 
import Admin from "./admin/AdminDashboard";
import HomePage from "./pages/HomePage";
import Layout from "./components/ui/Layout";
import CrudProductos from "./admin/ProductCrud";
import CrudCategorias from "./admin/CategoryCrud";
import { Navigate } from "react-router-dom";
import LoginAdmin from "./admin/AdminLogin";

function PrivateRoute({ children }) {
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  return isAdmin ? children : <Navigate to="/login" />;
}

export  const RouterApp = ()=>{
    return(
        <>
        <Routes>
            <Route>
                <Route path="/admin/login" element={<PrivateRoute><LoginAdmin/></PrivateRoute>}/>
                <Route path="/admin" element={<PrivateRoute><Admin/></PrivateRoute>}/>
                <Route path="/admin/productos" element={<PrivateRoute><CrudProductos/></PrivateRoute>}/>
                <Route path="/admin/categorias" element={<PrivateRoute><CrudCategorias/></PrivateRoute>}/>
            </Route>
                <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="/categorias" element={<Categorias/>}/>
                <Route index element={<HomePage/>}/>
                <Route path="/productos/:id" element={<ProductoDetalle/>}/>
                {/*<Route path="/carrito" element={<Carrito/>}/>*/}
                <Route path="/productos" element={<ProductoDetalle/>}/>
            </Route>
        </Routes>

        </>
    );
};