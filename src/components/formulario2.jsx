import { useState } from "react";
import { useFocus } from "../hooks/useFocus2";

export default function Formulario2() {
  const [form, setForm] = useState({
    matricula: "",
    nombre: "",
    apellido: "",
    edad: "",
    universidad: "",
    carrera: "",
  });

  const [enviado, setEnviado] = useState(false);
  const { ref, select, clear } = useFocus();

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  const handleReset = () => {
    setForm({
      matricula: "",
      nombre: "",
      apellido: "",
      edad: "",
      universidad: "",
      carrera: "",
    });
    setEnviado(false);
    clear();
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          ref={ref}
          type="text"
          placeholder="Matricula"
          value={form.matricula}
          onChange={(e) => handleChange("matricula", e.target.value)}
        />
        <input
          type="text"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => handleChange("nombre", e.target.value)}
        />
        <input
          type="text"
          placeholder="Apellido"
          value={form.apellido}
          onChange={(e) => handleChange("apellido", e.target.value)}
        />
        <input
          type="text"
          placeholder="Edad"
          value={form.edad}
          onChange={(e) => handleChange("edad", e.target.value)}
        />
        <input
          type="text"
          placeholder="Universidad"
          value={form.universidad}
          onChange={(e) => handleChange("universidad", e.target.value)}
        />
        <input
          type="text"
          placeholder="Carrera"
          value={form.carrera}
          onChange={(e) => handleChange("carrera", e.target.value)}
        />
        <button type="submit">Enviar</button>
        <button type="button" onClick={handleReset}>
          Limpiar
        </button>
      </form>
      {enviado && (
        <div>
          <h3>Datos Enviados:</h3>
          <p>Matricula: {form.matricula}</p>
          <p>Nombre: {form.nombre}</p>
          <p>Apellido: {form.apellido}</p>
          <p>Edad: {form.edad}</p>
          <p>Universidad: {form.universidad}</p>
          <p>Carrera: {form.carrera}</p>
        </div>
      )}
    </>
  );
}
