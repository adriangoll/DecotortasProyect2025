// Imports
import React, { useEffect, useState } from "react";
import ListaProductos from "./ProductGrid";
import axios from "axios";

// Componente para carga de productos y manejar estados
function MostrarLista() {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/productos");
        setProductos(res.data);
      } catch (err) {
        setError("Error al cargar productos");
      }
    };
    fetchProductos();
  }, []);

  return (
    <>
      {error && <p className="text-red-500">{error}</p>}
      <ListaProductos productos={productos} />
    </>
  );
}

export default MostrarLista;
