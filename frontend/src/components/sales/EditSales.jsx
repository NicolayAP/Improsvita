import React, { useEffect, useState } from "react";
import { getAllSales, updateSale } from "../../services/salesService";
import "../../styles/SowingModal.css";

export default function EditSales({ saleId, onClose, onUpdated }) {
  const [sale, setSale] = useState(null);

  const [quantitySold, setQuantitySold] = useState("");
  const [unitPrice, setUnitPrice] = useState("");

  useEffect(() => {
    loadSale();
  }, [saleId]);

  const loadSale = async () => {
    const res = await getAllSales();
    const found = res.data.find(s => s.id === saleId);
    setSale(found || null);

    if (found) {
      setQuantitySold(found.quantitySold);
      setUnitPrice(found.unitPrice);
    }
  };

  if (!sale) return null;

  const handleUpdate = async () => {
    const payload = {
      quantitySold: Number(quantitySold),
      unitPrice: Number(unitPrice)
    };

    await updateSale(saleId, payload);
    onUpdated();
  };

  return (
    <div className="modal-bg">
      <div className="modal-box">
        <h2>Editar Venta</h2>

        <p><b>Siembra:</b> {sale.seedName}</p>

        <label>Cantidad vendida</label>
        <input
          type="number"
          value={quantitySold}
          onChange={(e) => setQuantitySold(e.target.value)}
        />

        <label>Precio unitario</label>
        <input
          type="number"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
        />

        <button className="btn-save" onClick={handleUpdate}>Actualizar</button>
        <button className="btn-cancel" onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}
