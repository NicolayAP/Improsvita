import React, { useEffect, useState } from "react";

import { getAllSales } from "../services/salesService";
import RegisterSale from "../components/sales/RegisterSales";
import EditSale from "../components/sales/EditSales";
import DeleteSale from "../components/sales/DeleteSales";

import "../styles/SalesPage.css";

import searchIcon from "../images/buscar.png";
import addIcon from "../images/agregar.png";
import editIcon from "../images/editar.png";
import deleteIcon from "../images/eliminar.png";

export default function SalesPage() {
  const [sales, setSales] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [openRegister, setOpenRegister] = useState(false);
  const [openEdit, setOpenEdit] = useState(null);
  const [openDelete, setOpenDelete] = useState(null);

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = () => {
    getAllSales()
      .then((res) => setSales(res.data))
      .catch((err) => console.error("Error cargando ventas:", err));
  };

  // ✅ CORREGIDO: filtrar por seedName en lugar de sowingName
  const filteredSales = sales.filter((s) =>
    s.seedName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="sales-container">

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-box">
          <img src={searchIcon} alt="" />
          <input
            type="text"
            placeholder="Buscar venta..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="toolbar-actions">
          <button className="icon-btn" onClick={() => setOpenRegister(true)}>
            <img src={addIcon} alt="" />
          </button>
        </div>
      </div>

      {/* Lista */}
      <div className="sales-list">
        {filteredSales.length === 0 ? (
          <div className="empty-state">
            <p>No hay ventas registradas</p>
          </div>
        ) : (
          filteredSales.map((s) => (
            <div key={s.id} className="sales-item">
              <div className="item-info">
                <div className="sale-details">

                  <span className="sale-name">
                    {s.seedName} — {s.quantitySold} unidades
                  </span>

                  <span className="sale-meta">💲 Precio unitario: ${s.unitPrice?.toFixed(2)}</span>
                  <span className="sale-meta">🧮 Total: ${s.totalPrice?.toFixed(2)}</span>
                  <span className="sale-meta">
                    📅 Fecha: {s.saleDate ? new Date(s.saleDate).toLocaleDateString() : 'N/A'}
                  </span>

                  {s.contactName && (
                    <span className="sale-meta contact-block">
                      👤 Cliente: {s.contactName}
                    </span>
                  )}

                </div>
              </div>

              <div className="item-actions">
                <button onClick={() => setOpenEdit(s)}>
                  <img src={editIcon} alt="" />
                </button>
                <button onClick={() => setOpenDelete(s)}>
                  <img src={deleteIcon} alt="" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modales */}
      {openRegister && (
        <RegisterSale
          onClose={() => setOpenRegister(false)}
          onSaved={() => {
            setOpenRegister(false);
            loadSales();
          }}
        />
      )}

      {openEdit && (
        <EditSale
          sale={openEdit}
          onClose={() => setOpenEdit(null)}
          onUpdated={() => {
            setOpenEdit(null);
            loadSales();
          }}
        />
      )}

      {openDelete && (
        <DeleteSale
          sale={openDelete}
          onClose={() => setOpenDelete(null)}
          onDeleted={() => {
            setOpenDelete(null);
            loadSales();
          }}
        />
      )}

    </div>
  );
}