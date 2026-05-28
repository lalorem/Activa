const App = () => {

    // =========================
    // STATES
    // =========================

    const [user, setUser] =
        useState(null);

    const [selectedContract, setSelectedContract] =
        useState(null);

    const [dbData, setDbData] =
        useState({
            contratos: [],
            ordenes: [],
            listas: []
        });

    const [loading, setLoading] =
        useState(true);


    // =========================
    // LOAD FIRESTORE DATA
    // =========================

    useEffect(() => {

        const loadFirestoreData =
            async () => {

                try {

                    // =========================
                    // CONTRATOS
                    // =========================

                    const contratosSnap =
                        await db
                            .collection("contratos")
                            .get();

                    const contratos =
                        contratosSnap.docs.map(
                            (doc) => ({
                                id: doc.id,
                                ...doc.data()
                            })
                        );


                    // =========================
                    // ORDENES
                    // =========================

                    const ordenesSnap =
                        await db
                            .collection("ordenes")
                            .get();

                    const ordenes =
                        ordenesSnap.docs.map(
                            (doc) => ({
                                id: doc.id,
                                ...doc.data()
                            })
                        );


                    // =========================
                    // LISTAS
                    // =========================

                    const listasSnap =
                        await db
                            .collection("listas")
                            .get();

                    const listas =
                        listasSnap.docs.map(
                            (doc) => ({
                                id: doc.id,
                                ...doc.data()
                            })
                        );


                    // =========================
                    // SET DATA
                    // =========================

                    setDbData({

                        contratos,

                        ordenes,

                        listas

                    });


                    console.log(
                        "FIRESTORE DATA:",
                        {
                            contratos,
                            ordenes,
                            listas
                        }
                    );

                } catch (err) {

                    console.error(err);

                } finally {

                    setLoading(false);

                }

            };


        loadFirestoreData();

    }, []);


    // =========================
    // LOGIN
    // =========================

    const handleLogin = (
        ejecutivo,
        password
    ) => {

        setUser({
            name: ejecutivo,
            role: ejecutivo
        });

    };


    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">

                <div className="text-center">

                    <div className="w-12 h-12 border-4 border-[#1a8241] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

                    <p className="text-gray-600 font-medium">
                        Cargando plataforma...
                    </p>

                </div>

            </div>

        );

    }


    // =========================
    // LOGIN SCREEN
    // =========================

    if (!user) {

        return (

            <LoginScreen
                onLogin={handleLogin}
                loading={false}
                error={null}
                usuariosDisponibles={
                    dbData.usuarios || []
                }
            />

        );

    }


    // =========================
    // CONTRACT SELECTION
    // =========================

    if (!selectedContract) {

        return (

           
<ContractSelection
    user={user}
    dbData={dbData}
    contratos={dbData.contratos}
    onLogout={() => setUser(null)}
    onSelectContract={
        setSelectedContract
    }
/>



        );

    }


    // =========================
    // MAIN APP
    // =========================

    return (

        <MainApp
            contrato={selectedContract}
            user={user}
            dbData={dbData}
            onBack={() =>
                setSelectedContract(null)
            }
            onLogout={() => setUser(null)}
        />

    );

};


// =========================
// RENDER
// =========================

ReactDOM
    .createRoot(
        document.getElementById("root")
    )
    .render(<App />);
