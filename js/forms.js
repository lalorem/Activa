const OrderForm = ({
  headers,
  formData,
  setFormData,
  onSubmit,
  submitText = "Guardar"
}) => {

  return (

    <form
      onSubmit={onSubmit}
      className="space-y-4"
    >

      {headers.map((header) => (

        <div key={header}>

          <label className="block text-sm font-medium text-gray-600 mb-1">

            {header}

          </label>

          <input
            type="text"
            value={formData[header] || ""}
            onChange={(e) => {

              setFormData({
                ...formData,
                [header]: e.target.value
              });

            }}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1a8241]"
          />

        </div>

      ))}


      <button
        type="submit"
        className="w-full bg-[#1a8241] hover:bg-green-800 text-white py-3 rounded-xl font-semibold transition-colors"
      >

        {submitText}

      </button>

    </form>

  );

};

