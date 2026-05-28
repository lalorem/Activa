const App = () => {

  const [user, setUser] =
    useState(null);

  const [selectedContract, setSelectedContract] =
    useState(null);

  const [dbData, setDbData] =
    useState({
      headers: [],
      ordenes: [],
      contratos: []
    });

  const [loading, setLoading] =
    useState(true);


  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    const load = async () => {

      try {

        const data =
          await fetchData();

        if (data) {
          setDbData(data);
        }

      } catch (err) {

        console.error(err);

      } finally {

        setLoading(false);

      }

    };

    load();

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

