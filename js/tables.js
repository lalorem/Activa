const OrdersTable = ({
  dbData,
  contrato,
  search,
  setSearch,
  onEdit,
  onDelete
}) => {

  const rows =
    dbData.ordenes || [];


  const contratoNombre =
    contrato?.entidad
      ?.toLowerCase()
      ?.trim();


  const filteredRows =
    rows.filter((row) => {

      const contratoKey =
        Object.keys(row).find((k) =>
          k.toLowerCase().includes("contrato")
        );

      const contratoValue =
        contratoKey
          ? (row[contratoKey] || "")
              .toString()
              .toLowerCase()
              .trim()
          : "";

      const matchesContrato =
        contratoValue === contratoNombre;

      const matchesSearch =
        JSON.stringify(row)
          .toLowerCase()
          .includes(search.toLowerCase());

      return (
        matchesContrato &&
        matchesSearch
      );

    });


  return (

    <div className="space-y-5">

      {/* TOPBAR */}

      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

        <input
          type="text"
          placeholder="Buscar..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full md:max-w-sm px-4 py-2.5 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1a8241]"
        />

      </div>


      {/* TABLE */}

      <div className="overflow-auto bg-white rounded-2xl border border-gray-100 shadow-sm">

        <table className="w-full text-sm">

          <thead className="bg-[#1a8241] text-white">

            <tr>

              {dbData.headers?.map((h) => (

                <th
                  key={h}
                  className="px-4 py-3 text-left whitespace-nowrap"
                >
                  {h}
                </th>

              ))}

              <th className="px-4 py-3">
                Acciones
              </th>

            </tr>

          </thead>


          <tbody>

            {filteredRows.map((row, idx) => (

              <tr
                key={idx}
                className="border-b border-gray-100 hover:bg-gray-50"
              >

                {dbData.headers?.map((h) => (

                  <td
                    key={h}
                    className="px-4 py-3 whitespace-nowrap"
                  >
                    {row[h]}
                  </td>

                ))}

                <td className="px-4 py-3">

                  <div className="flex gap-2">

                    <button
                      onClick={() => onEdit(row)}
                      className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600"
                    >

                      <i
                        data-lucide="pencil"
                        className="w-4 h-4"
                      ></i>

                    </button>


                    <button
                      onClick={() => onDelete(row)}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                    >

                      <i
                        data-lucide="trash-2"
                        className="w-4 h-4"
                      ></i>

                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

};

