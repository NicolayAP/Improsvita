import React from "react";
import { deleteSale } from "../../services/salesService";
import "../../styles/SowingModal.css";

export default function DeleteSales({ saleId, onClose, onDeleted }) {
  const handleDelete = async () => {
    await deleteSale(saleId);
    onDeleted();
  };

  return (
    <div className="modal-bg">
      <div className="modal-box">
        <h2>¿Eliminar venta?</h2>
        <p>Esta acción no se puede deshacer.</p>

        <button className="btn-delete" onClick={handleDelete}>Eliminar</button>
        <button className="btn-cancel" onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}
