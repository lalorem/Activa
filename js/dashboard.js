const DashboardSection = ({
  contrato
}) => {

  // =========================
  // STATES
  // =========================

  const [ordenes, setOrdenes] =
    useState([]);


  // =========================
  // LOAD FIRESTORE
  // =========================

  useEffect(() => {

    const loadOrdenes = async () => {

      try {

        const snapshot =
          await db
            .collection("ordenes")
            .get();

        const data =
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          }));


        console.log(
          "ORDENES FIRESTORE:",
          data
        );


        setOrdenes(data);

      } catch (err) {

        console.error(err);

      }

    };

    loadOrdenes();

  }, []);


  // =========================
  // CONTRATO ACTUAL
  // =========================

  const contratoNombre =
    contrato?.entidad
      ?.toString()
      ?.toLowerCase()
      ?.trim() || "";


  // =========================
  // FILTRAR ÓRDENES
  // =========================

  const ordenesContrato =
    ordenes.filter((o) => {

      const contratoKey =
        Object.keys(o).find((k) =>
          k
            .toLowerCase()
            .includes("contrato")
        );


      const value = contratoKey
        ? (o[contratoKey] || "")
            .toString()
            .toLowerCase()
            .trim()
        : "";


      return value.includes(
        contratoNombre
      );

    });


  // =========================
  // KPIs
  // =========================

  const totalOrdenes =
    ordenesContrato.length;


  const totalAprobado =
    ordenesContrato.reduce((sum, o) => {

      const key =
        Object.keys(o).find((k) =>
          k
            .toLowerCase()
            .includes("valor aprobado")
        );

      return sum + parseNum(o[key]);

    }, 0);


  const totalFacturado =
    ordenesContrato.reduce((sum, o) => {

      const key =
        Object.keys(o).find((k) =>
          k
            .toLowerCase()
            .includes("valor facturado")
        );

      return sum + parseNum(o[key]);

    }, 0);


  // =========================
  // RENDER
  // =========================

  return (

    <div className="space-y-6">

      {/* KPIs */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">

          <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">
            Órdenes
          </p>

          <h2 className="text-3xl font-bold text-[#1a8241]">
            {totalOrdenes}
          </h2>

        </div>


        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">

          <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">
            Valor Aprobado
          </p>

          <h2 className="text-2xl font-bold text-[#1a8241]">

            ${formatNum(totalAprobado)}

          </h2>

        </div>


        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">

          <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">
            Valor Facturado
          </p>

          <h2 className="text-2xl font-bold text-[#1a8241]">

            ${formatNum(totalFacturado)}

          </h2>

        </div>

      </div>


      {/* TABLA */}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-auto">

        <table className="w-full text-sm">

          <thead className="bg-gray-50">

            <tr>

              <th className="text-left px-4 py-3">
                Proveedor
              </th>

              <th className="text-left px-4 py-3">
                Valor Aprobado
              </th>

              <th className="text-left px-4 py-3">
                Valor Facturado
              </th>

            </tr>

          </thead>


          <tbody>

            {ordenesContrato.map((o, idx) => {

              const proveedorKey =
                Object.keys(o).find((k) =>
                  k
                    .toLowerCase()
                    .includes("proveedor")
                );

              const aprobadoKey =
                Object.keys(o).find((k) =>
                  k
                    .toLowerCase()
                    .includes("valor aprobado")
                );

              const facturadoKey =
                Object.keys(o).find((k) =>
                  k
                    .toLowerCase()
                    .includes("valor facturado")
                );

              return (

                <tr
                  key={idx}
                  className="border-t border-gray-100"
                >

                  <td className="px-4 py-3">

                    {o[proveedorKey] || "-"}

                  </td>

                  <td className="px-4 py-3">

                    $
                    {formatNum(
                      parseNum(
                        o[aprobadoKey]
                      )
                    )}

                  </td>

                  <td className="px-4 py-3">

                    $
                    {formatNum(
                      parseNum(
                        o[facturadoKey]
                      )
                    )}

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

    </div>

  );

};

