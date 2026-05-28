const ContractSelection = ({
    contratos,
    onSelectContract,
    onLogout,
    user,
    dbData
}) => {



    // =========================
    // STATES
    // =========================

    const [search, setSearch] =
        useState("");

    const [activeTab, setActiveTab] =
        useState("contratos");


    // =========================
    // ICONS
    // =========================

    useEffect(() => {

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }

    });


    // =========================
    // USER ROLE
    // =========================

    const isDirectivo =
        user.role === "Directivos";


    // =========================
    // FILTRAR CONTRATOS
    // =========================

const misContratos = contratos;




    // =========================
    // SEARCH
    // =========================

    const filtered = misContratos;

    console.log("CONTRATOS:", contratos);
    console.log("MIS CONTRATOS:", misContratos);
    console.log("FILTRADOS:", filtered);

    // =========================
    // ORDENES
    // =========================

    const misContratosNombres =
        misContratos.map((c) =>
            (c.entidad || "")
                .toString()
                .toLowerCase()
                .trim()
        );


    const misOrdenes = useMemo(() => {

        return (
            dbData?.ordenes || []
        ).filter((o) => {

            const contratoKey =
                Object.keys(o).find((k) =>
                    k
                        .toLowerCase()
                        .includes("contrato")
                );


            const cName = contratoKey
                ? (
                    o[contratoKey] || ""
                )
                    .toString()
                    .toLowerCase()
                    .trim()
                : "";


            return misContratosNombres.includes(
                cName
            );

        });

    }, [
        dbData,
        misContratosNombres
    ]);


    // =========================
    // APROBADO
    // =========================

    const aprobadoData = useMemo(() => {

        return misContratos
            .map((c) => {

                const orders =
                    misOrdenes.filter((o) => {

                        const contratoKey =
                            Object.keys(o).find((k) =>
                                k
                                    .toLowerCase()
                                    .includes("contrato")
                            );


                        const cName = contratoKey
                            ? (
                                o[contratoKey] || ""
                            )
                                .toString()
                                .toLowerCase()
                                .trim()
                            : "";


                        return (
                            cName ===
                            c.entidad
                                .toString()
                                .toLowerCase()
                                .trim()
                        );

                    });


                const total =
                    orders.reduce(
                        (sum, o) => {

                            const aprobadoKey =
                                Object.keys(o).find((k) =>
                                    k
                                        .toLowerCase()
                                        .includes(
                                            "valor aprobado"
                                        )
                                );

                            return (
                                sum +
                                parseNum(
                                    o[aprobadoKey]
                                )
                            );

                        },
                        0
                    );


                return {

                    label:
                        c.entidad.length > 20
                            ? c.entidad.substring(
                                0,
                                20
                            ) + "..."
                            : c.entidad,

                    value: total

                };

            })
            .filter((d) => d.value > 0);

    }, [
        misContratos,
        misOrdenes
    ]);


    // =========================
    // FACTURADO
    // =========================

    const facturadoData = useMemo(() => {

        return misContratos
            .map((c) => {

                const orders =
                    misOrdenes.filter((o) => {

                        const contratoKey =
                            Object.keys(o).find((k) =>
                                k
                                    .toLowerCase()
                                    .includes("contrato")
                            );


                        const cName = contratoKey
                            ? (
                                o[contratoKey] || ""
                            )
                                .toString()
                                .toLowerCase()
                                .trim()
                            : "";


                        return (
                            cName ===
                            c.entidad
                                .toString()
                                .toLowerCase()
                                .trim()
                        );

                    });


                const total =
                    orders.reduce(
                        (sum, o) => {

                            const facturadoKey =
                                Object.keys(o).find((k) =>
                                    k
                                        .toLowerCase()
                                        .includes(
                                            "valor facturado"
                                        )
                                );

                            return (
                                sum +
                                parseNum(
                                    o[facturadoKey]
                                )
                            );

                        },
                        0
                    );


                return {

                    label:
                        c.entidad.length > 20
                            ? c.entidad.substring(
                                0,
                                20
                            ) + "..."
                            : c.entidad,

                    value: total

                };

            })
            .filter((d) => d.value > 0);

    }, [
        misContratos,
        misOrdenes
    ]);


    // =========================
    // PROVEEDORES
    // =========================

    const provData = useMemo(() => {

        const provConEvidencia = {};

        misOrdenes.forEach((o) => {

            const provKey =
                Object.keys(o).find((k) =>
                    k
                        .toLowerCase()
                        .includes(
                            "nombre proveedor"
                        )
                );


            const prov =
                provKey
                    ? o[provKey]
                    : null;


            const evKey =
                Object.keys(o).find((k) =>
                    k
                        .toLowerCase()
                        .includes(
                            "informe de evidencias"
                        )
                );


            const ev = evKey
                ? o[evKey]
                    .toString()
                    .toUpperCase()
                    .trim()
                : "";


            if (
                prov &&
                (
                    ev === "SÍ" ||
                    ev === "SI" ||
                    ev === "SĪ"
                )
            ) {

                provConEvidencia[prov] =
                    (
                        provConEvidencia[prov] || 0
                    ) + 1;

            }

        });


        return Object.keys(
            provConEvidencia
        )
            .map((k) => ({

                label: k,

                value:
                    provConEvidencia[k]

            }))
            .sort(
                (a, b) =>
                    b.value - a.value
            );

    }, [misOrdenes]);


    // =========================
    // RENDER
    // =========================

    return (

        <div className="min-h-screen bg-[#f8f9fa] flex flex-col">

            {/* HEADER */}

            <header className="bg-[#e0e1dd] pt-4 flex flex-col border-b border-gray-300 shadow-sm z-20">

                <div className="px-6 flex justify-between items-center pb-4">

                    <div className="flex items-center gap-3">

                        <i
                            data-lucide="folder-open"
                            className="text-[#1a8241] w-7 h-7"
                        ></i>

                        <div>

                            <h1 className="text-xl font-bold text-[#1a8241] leading-tight">
                                Panel de Control
                            </h1>

                            <p className="text-xs text-gray-600 font-medium">
                                Plataforma ACTIVA
                            </p>

                        </div>

                    </div>


                    <div className="flex items-center gap-4">

                        <div className="text-right hidden sm:block">

                            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                                Perfil
                            </p>

                            <p className="text-sm font-bold text-[#1a8241]">
                                {user.name}
                            </p>

                        </div>


                        <button
                            onClick={onLogout}
                            className="p-2 text-gray-600 hover:bg-black/10 hover:text-[#1a8241] rounded-lg transition-colors flex items-center gap-2"
                        >

                            <i
                                data-lucide="log-out"
                                className="w-5 h-5"
                            ></i>

                            <span className="hidden sm:inline text-sm font-medium">
                                Salir
                            </span>

                        </button>

                    </div>

                </div>

            </header>

        </div>

    );

};
