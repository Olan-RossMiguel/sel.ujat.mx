import { useState } from "react";

function App() {
  const [showCredential, setShowCredential] = useState(true);

  const studentData = {
    name: "Jesús Miguel Olán Rosado",
    degree: "Licenciado en Idiomas",
    expeditionDate: "28 de julio de 2025",
    status: "VÁLIDA",
    studentType: "ALUMNO INSCRITO",
  };

  return (
    <div
      className="min-h-screen bg-white m-0 p-0"
      style={{ fontFamily: "'Times New Roman', Times, serif" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <header
          className="
  bg-[#033B46]
  max-w-7xl
  mx-auto
  px-6 sm:px-8 lg:px-12
  py-3 sm:py-4
"
        >
          <div className="flex items-center">
            <h1 className="m-0">
              <img
                src="https://www.ujat.mx/Content/images/escudo.png"
                alt="Escudo UJAT"
                className="h-20 sm:h-24 md:h-28 object-contain"
              />
            </h1>
          </div>
        </header>
      
        
<div className="contenedor-encabezado encabezado-mt">
  <h2 className="h2-clean">
    Secretaría de Servicios Académicos
  </h2>
</div>

<div className="contenedor-encabezado">
  <h2 className="h2-clean">
    Dirección de Servicios Escolares
  </h2>
</div>

<div className="contenedor-encabezado">
  <h3 className="h3-clean">
    Validación de Documentos
  </h3>
</div>


        {/* Credential Card */}
        {showCredential && (
          <div
            className="
  bg-white
  border border-[#C3D4DB]
  rounded-[10px]
  p-2
  m-2
  shadow-[0_0_1px_rgb(81,101,111)]
  overflow-hidden
"
          >
            {/* Card Header */}
            <div
              className="
  bg-[#033B46]
  text-white
  text-center
  border border-[#C3D4DB]
  rounded-[10px]
  p-[0.1em]
  m-[0.1em]
  font-['Montserrat']
"
            >
              <h2 className=" h2-clean text-lg sm:text-xl font-bold">
                Credencial de Alumno
              </h2>
            </div>

            {/* Card Content */}

            <br />

            {/* Estado */}
            <h2 className="h2-clean   text-[#0000ff] text-center font-bold">
              {studentData.status}
            </h2>

            <h3 className="h3-clean">{studentData.name}</h3>

            <h3 className="h3-clean">{studentData.degree}</h3>

            <h3 className="h3-clean">
              Fecha de expedición {studentData.expeditionDate}
            </h3>

            {/* Tipo de alumno */}
            <h3 className="h3-clean text-[#0000ff] text-center font-bold">
              {studentData.studentType}
            </h3>

            <div className="text-center mt-2">
              <img
                src={studentData.photo}
                alt="Foto del estudiante"
                className="
      w-[120px]
      h-[180px]
      border-2
      border-black
      inline-block
      object-cover
    "
              />
            </div>

            <br />

            {/* Botón */}
            <button
              onClick={() => setShowCredential(false)}
              className="
    px-6 py-[0.7em]

    rounded-[30px]
    border-2 border-black
    bg-[#033B46]
    text-white
    font-['Montserrat']
    text-[0.9em]
    leading-none
  "
            >
              Salir
            </button>
          </div>
        )}
        <footer className="bg-[#033b46] text-white mt-[3%] px-2 py-1 text-[0.8em] sm:text-[0.9em]">
          <table className="w-full border-collapse">
            <tbody>
              <tr>
                {/* Columna iconos (35%) */}
                <td
                  className="text-center align-middle"
                  style={{ width: "35%" }}
                >
                  <a
                    href="https://x.com/BuzonDse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                    aria-label="X"
                  >
                    <svg
                      className="inline w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.facebook.com/p/Buz%C3%B3n-DSE-100083390074591/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                    aria-label="Facebook"
                  >
                    <svg
                      className="inline w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </td>

                {/* Columna dirección (65%) */}
{/* Columna dirección (65%) */}
<td
  className="
    align-middle
    text-center
    lg:text-left
  "
  style={{ width: '65%' }}
>
  Av. Universidad s/n, Zona de la Cultura, Col. Magisterial,
  Vhsa, Centro, Tabasco, Mex. C.P. 86040. Tel (993) 358 15 00
</td>


              </tr>
            </tbody>
          </table>
        </footer>
      </div>
    </div>
  );
}

export default App;
