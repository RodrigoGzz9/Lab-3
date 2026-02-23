import { useEffect, useState, useRef, use } from "react";
import { Focus } from "../hooks/useFocus";
export default function Formulario() {
    const [form, setForm] = useState({
        matricula: "",
        nombre: "",
        apellido: "",
        edad:"",
        universidad: "",
        carrera: "",
    });

    const [enviado, setEnviado] = useState(false);

    const {inputref, select}= Focus();

    const enviar = (e) => {
        e.preventDefault();
        setEnviado(true);
    };

    return(
        <>
        <form onSubmit={enviar}>
            <input ref={inputref} type="text" placeholder="Matricula" value={form.matricula} onChange={(e) => setForm({...form, matricula: e.target.value})}/>
            <input type="text" placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({...form, nombre: e.target.value})}/>
            <input type="text" placeholder="Apellido" value={form.apellido} onChange={(e) => setForm({...form, apellido: e.target.value})}/>
            <input type="text" placeholder="Edad" value={form.edad} onChange={(e) => setForm({...form, edad: e.target.value})}/>
            <input type="text" placeholder="Universidad" value={form.universidad} onChange={(e) => setForm({...form, universidad: e.target.value})}/>
            <input type="text" placeholder="Carrera" value={form.carrera} onChange={(e) => setForm({...form, carrera: e.target.value})}/>
            <button type="submit">Enviar</button>
        </form>
        {enviado && (
            <>
            <p>Matricula: {form.matricula}</p>
            <p>Nombre: {form.nombre}</p>
            <p>Apellido: {form.apellido}</p>
            <p>Edad: {form.edad}</p>
            <p>Universidad: {form.universidad}</p>
            <p>Carrera: {form.carrera}</p>
            </>
        )}
        </>
    );
}