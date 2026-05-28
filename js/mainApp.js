const MainApp = ({
  contrato,
  user,
  dbData,
  onBack,
  onLogout
}) => {

  // =========================
  // STATES
  // =========================

  const [loading, setLoading] =
    useState(false);

  const [toast, setToast] =
    useState(null);

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const [search, setSearch] =
    useState("");

  const [selectedRow, setSelectedRow] =
    useState(null);

  const [showCreateModal, setShowCreateModal] =
    useState(false);

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);


  // =========================
  // EFFECTS
  // =========================

  useEffect(() => {

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

  });


  // =========================
  // HELPERS
  // =========================

  const showSuccess = (message) => {

    setToast({
      type: "success",
      message
    });

  };


  const showError = (message) => {

    setToast({
      type: "error",
      message
    });

  };


  // =========================
  // RENDER
  // =========================

  return (

    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">

      {/* HEADER */}

      <header className="bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <button
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >

            <i
              data-lucide="arrow-left"
              className="w-5 h-5"
            ></i>

          </button>


          <div>

            <h1 className="text-xl font-bold text-[#1a8241]">

              {contrato?.entidad || "Contrato"}

            </h1>

            <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">

              Plataforma ACTIVA

            </p>

          </div>

        </div>


        <div className="flex items-center gap-3">

          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-medium transition-colors"
          >

            <i
              data-lucide="log-out"
              className="w-4 h-4"
            ></i>

            Salir

          </button>

        </div>

      </header>


      {/* NAVIGATION */}

      <div className="bg-white border-b border-gray-200 px-6 flex gap-6">

        <button
          onClick={() =>
            setActiveTab("dashboard")
          }
          className={`py-4 text-sm font-bold border-b-[3px] transition-colors ${
            activeTab === "dashboard"
              ? "border-[#1a8241] text-[#1a8241]"
              : "border-transparent text-gray-500"
          }`}
        >

          Dashboard

        </button>


        <button
          onClick={() =>
            setActiveTab("ordenes")
          }
          className={`py-4 text-sm font-bold border-b-[3px] transition-colors ${
            activeTab === "ordenes"
              ? "border-[#1a8241] text-[#1a8241]"
              : "border-transparent text-gray-500"
          }`}
        >

          Órdenes

        </button>

      </div>


      {/* CONTENT */}

      <main className="flex-1 p-6">

        {/* DASHBOARD */}

        {activeTab === "dashboard" && (

          <DashboardSection
            contrato={contrato}
            dbData={dbData}
          />

        )}


        {/* TABLA */}

        {activeTab === "ordenes" && (

          <OrdersTable
            dbData={dbData}
            contrato={contrato}
            search={search}
            setSearch={setSearch}
            onEdit={(row) => {

              setSelectedRow(row);

              setShowEditModal(true);

            }}
            onDelete={(row) => {

              setSelectedRow(row);

              setShowDeleteModal(true);

            }}
          />

        )}

      </main>


      {/* MODALS */}

      {showCreateModal && (

        <CreateOrderModal
          contrato={contrato}
          onClose={() =>
            setShowCreateModal(false)
          }
          onSuccess={showSuccess}
          onError={showError}
        />

      )}


      {showEditModal && (

        <EditOrderModal
          row={selectedRow}
          onClose={() =>
            setShowEditModal(false)
          }
          onSuccess={showSuccess}
          onError={showError}
        />

      )}


      {/* TOAST */}

      {toast && (

        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />

      )}


      {/* LOADING */}

      {loading && (

        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-[100]">

          <div className="bg-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3">

            <i
              data-lucide="loader-2"
              className="w-5 h-5 animate-spin text-[#1a8241]"
            ></i>

            <span className="font-medium text-gray-700">
              Procesando...
            </span>

          </div>

        </div>

      )}

    </div>

  );

};

