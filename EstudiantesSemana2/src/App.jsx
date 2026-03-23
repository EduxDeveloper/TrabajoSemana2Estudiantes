import { useState } from 'react'
import InputText from '../Components/InputText';
import Boton from '../Components/Boton';
import './App.css'

function App() {

  const [estudiante, setEstudiante] = useState("");
  const [estudiantes, setEstudiantes] = useState([]);

  const [edad, setEdad] = useState("");
  const [edades, setEdades] = useState([]);

  const [carnet, setCarnet] = useState("");
  const [carnets, setCarnets] = useState([]);

  const agregarEstudiante = () => {
    setEstudiantes([...estudiantes, estudiante]);
    setEstudiante("");

    setEdades([...edades, edad]);
    setEdad("");

    setCarnets([...carnets, carnet]);
    setCarnet("");

    Swal.fire({
      position: "top-end",
      icon: "Listo!",
      title: "Estudiante Agregado",
      showConfirmButton: false,
      timer: 1500
    });
  }



  return (
    <>

      <h1>Registro de Estudiantes</h1>

      <InputText
        placeholder="nombre"
        value={estudiante}
        onChange={(e) => setEstudiante(e.target.value)}
        type="text"
      />

      <InputText
        placeholder="Edad"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
        type="number"
      />

      <InputText
        placeholder="Carnet"
        value={carnet}
        onChange={(e) => setCarnet(e.target.value)}
        type="number"
      />


      <Boton
        label="Agregar Estudiante"
        onClick={agregarEstudiante}
      />


      <div className="container mt-4">
        <h3 className="text-center mb-3">Listado</h3>
        <table className="table table-striped table-bordered text-center">
          <thead className="table-dark">
            <tr>
              <th>Nombre</th>
              <th>Edad</th>
              <th>Carnet</th>
            </tr>
          </thead>
          <tbody>
            {estudiantes.map((estudiante, index) => (
              <tr key={index}>
                <td>{estudiante}</td>
                <td>{edades[index]}</td>
                <td>{carnets[index]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </>
  )
}

export default App
