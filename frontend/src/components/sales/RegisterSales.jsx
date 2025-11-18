import React, { useEffect, useState } from "react";
import { createSale } from "../../services/salesService";
import { getSowingsReadyForSale } from "../../services/sowingService";
import "../../styles/SowingModal.css";

export default function RegisterSales({ onClose, onSaved }) {
  const [harvestList, setHarvestList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    sowingId: "",
    quantitySold: "",
    unitPrice: ""
  });

  useEffect(() => {
    loadHarvest();
  }, []);

  const loadHarvest = async () => {
    try {
      setLoading(true);
      const res = await getSowingsReadyForSale();
      setHarvestList(res.data || []);
    } catch (error) {
      console.error("Error cargando siembras listas para cosecha:", error);
      alert("Error cargando siembras listas para cosecha. Verifique que el servicio esté disponible.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (!form.sowingId || !form.quantitySold || !form.unitPrice) {
      alert("Todos los campos son obligatorios");
      return;
    }

    // Validar cantidad disponible
    const selectedSowing = harvestList.find(h => h.id === Number(form.sowingId));
    if (selectedSowing && Number(form.quantitySold) > selectedSowing.quantity) {
      alert(`La cantidad no puede exceder ${selectedSowing.quantity} unidades disponibles`);
      return;
    }

    const payload = {
      sowingId: Number(form.sowingId),
      quantitySold: Number(form.quantitySold),
      unitPrice: Number(form.unitPrice)
    };

    try {
      await createSale(payload);
      alert("Venta registrada exitosamente");
      onSaved();
    } catch (error) {
      console.error("Error al registrar venta:", error);
      const errorMsg = error.response?.data?.message || "Ocurrió un error al registrar la venta";
      alert(errorMsg);
    }
  };

  return (
    <div className="modal-bg">
      <div className="modal-box">
        <h2>Registrar Venta</h2>

        {loading ? (
          <p>Cargando siembras disponibles...</p>
        ) : harvestList.length === 0 ? (
          <p style={{ color: '#ff6b6b', textAlign: 'center', padding: '20px' }}>
            No hay siembras listas para cosecha
          </p>
        ) : (
          <>
            <label>Seleccione una siembra</label>
            <select
              name="sowingId"
              value={form.sowingId}
              onChange={handleChange}
            >
              <option value="">Seleccione</option>

              {harvestList.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.seedName} — Disponible: {h.quantity} unidades
                </option>
              ))}
            </select>

            <label>Cantidad a vender</label>
            <input
              type="number"
              name="quantitySold"
              value={form.quantitySold}
              onChange={handleChange}
              min="1"
              max={harvestList.find(h => h.id === Number(form.sowingId))?.quantity || 999999}
            />

            <label>Precio unitario ($)</label>
            <input
              type="number"
              name="unitPrice"
              value={form.unitPrice}
              onChange={handleChange}
              step="0.01"
              min="0"
            />

            <button 
              className="btn-save" 
              onClick={handleSave}
              disabled={loading}
            >
              Guardar
            </button>
          </>
        )}
        
        <button className="btn-cancel" onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}