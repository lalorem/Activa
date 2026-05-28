const CreateOrderModal = ({
  contrato,
  onClose,
  onSuccess,
  onError
}) => {

  const [formData, setFormData] =
    useState({});


  const headers = [
    "Número Orden",
    "Proveedor",
    "Valor Aprobado",
    "Valor Facturado"
  ];


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      console.log(formData);

      onSuccess(
        "Orden creada correctamente"
      );

      onClose();

    } catch (err) {

      onError(
        "Error al crear la orden"
      );

    }

  };


  return (

    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">

      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-6 overflow-auto max-h-[90vh]">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-bold text-[#1a8241]">

            Nueva Orden

          </h2>


          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >

            <i
              data-lucide="x"
              className="w-5 h-5"
            ></i>

          </button>

        </div>


        <OrderForm
          headers={headers}
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
        />

      </div>

    </div>

  );

};


// =========================
// EDIT ORDER MODAL
// =========================

const EditOrderModal = ({
  row,
  onClose,
  onSuccess,
  onError
}) => {

  const [formData, setFormData] =
    useState(row || {});


  const headers =
    Object.keys(row || {});


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      console.log(formData);

      onSuccess(
        "Orden actualizada correctamente"
      );

      onClose();

    } catch (err) {

      onError(
        "Error al actualizar"
      );

    }

  };


  return (

    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">

      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-6 overflow-auto max-h-[90vh]">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-bold text-[#1a8241]">

            Editar Orden

          </h2>


          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >

            <i
              data-lucide="x"
              className="w-5 h-5"
            ></i>

          </button>

        </div>


        <OrderForm
          headers={headers}
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          submitText="Actualizar"
        />

      </div>

    </div>

  );

};

