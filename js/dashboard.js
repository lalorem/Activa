const DashboardSection = ({
  contrato,
  dbData
}) => {

  const ordenes = dbData.ordenes || [];

  const contratoNombre =
    contrato?.entidad
      ?.toLowerCase()
      ?.trim() || "";


  const ordenesContrato =
    ordenes.filter((o) => {

      const contratoKey =
        Object.keys(o).find((k) =>
          k.toLowerCase().includes("contrato")
        );

      const value = contratoKey
        ? (o[contratoKey] || "")
            .toString()
            .toLowerCase()
            .trim()
        : "";

      return value === contratoNombre;

    });


  const totalOrdenes =
    ordenesContrato.length;


  const totalAprobado =
    ordenesContrato.reduce((sum, o) => {

      const key =
        Object.keys(o).find((k) =>
          k.toLowerCase().includes("valor aprobado")
        );

      return sum + parseNum(o[key]);

    }, 0);


  const totalFacturado =
    ordenesContrato.reduce((sum, o) => {

      const key =
        Object.keys(o).find((k) =>
          k.toLowerCase().includes("valor facturado")
        );

      return sum + parseNum(o[key]);

    }, 0);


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

    </div>

  );

};

