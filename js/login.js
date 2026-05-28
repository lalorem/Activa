const LoginScreen = ({
  onLogin,
  error,
  loading,
  usuariosDisponibles
}) => {

  const [ejecutivo, setEjecutivo] = useState("");

  const [password, setPassword] = useState("");


  let ejecutivosLista =
    usuariosDisponibles?.length > 0
      ? usuariosDisponibles.map((u) => u.ejecutivo)
      : ["Katheryn Zapata"];


  if (!ejecutivosLista.includes("Directivos")) {
    ejecutivosLista.push("Directivos");
  }


  useEffect(() => {

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

  }, [error, loading]);


  const onSubmit = (e) => {

    e.preventDefault();

    onLogin(ejecutivo, password);

  };


  return (

    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] via-white to-[#e0f2e9] flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 w-full max-w-md anim-slide-up">

        {/* HEADER */}

        <div className="flex flex-col items-center mb-6">

          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 text-[#1a8241]">

            <i
              data-lucide="file-text"
              className="w-8 h-8"
            ></i>

          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-[#1a8241] text-center">
            Órdenes de Pedido
          </h1>

          <p className="text-xs text-gray-500 mt-1 text-center font-medium tracking-widest uppercase">
            Plataforma ACTIVA
          </p>

        </div>


        {/* FORM */}

        <form onSubmit={onSubmit}>


          {/* SELECT USUARIO */}

          <div className="mb-4">

            <label className="block text-[11px] uppercase tracking-[0.1em] text-gray-500 mb-1.5 font-bold">

              Ejecutivo / Usuario

            </label>

            <select
              required
              value={ejecutivo}
              onChange={(e) => setEjecutivo(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-[14px] text-gray-800 focus:outline-none focus:border-[#1a8241] focus:ring-1 focus:ring-[#1a8241] transition-all"
            >

              <option value="" disabled>
                Selecciona tu perfil...
              </option>

              {ejecutivosLista.map((r) => (

                <option key={r} value={r}>
                  {r}
                </option>

              ))}

            </select>

          </div>


          {/* PASSWORD */}

          <div className="mb-5">

            <label className="block text-[11px] uppercase tracking-[0.1em] text-gray-500 mb-1.5 font-bold">

              Contraseña

            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-[14px] text-gray-800 focus:outline-none focus:border-[#1a8241] focus:ring-1 focus:ring-[#1a8241] transition-all"
            />

          </div>


          {/* ERROR */}

          {error && (

            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg flex items-start gap-2">

              <i
                data-lucide="alert-circle"
                className="w-4 h-4 mt-0.5 flex-shrink-0"
              ></i>

              <span>{error}</span>

            </div>

          )}


          {/* BOTÓN */}

          <button
            type="submit"
            disabled={
              loading ||
              !ejecutivo ||
              !password
            }
            className="w-full bg-[#1a8241] hover:bg-green-800 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
          >

            {loading ? (
              <>
                <i
                  data-lucide="refresh-cw"
                  className="w-4 h-4 animate-spin"
                ></i>

                Verificando...
              </>
            ) : (
              <>
                <i
                  data-lucide="log-in"
                  className="w-4 h-4"
                ></i>

                Iniciar Sesión
              </>
            )}

          </button>

        </form>

      </div>

    </div>

  );
};

