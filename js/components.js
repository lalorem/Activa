const Toast = ({ message, type, onClose }) => {

  useEffect(() => {

    const t = setTimeout(
      onClose,
      type === "error" ? 5000 : 3500
    );

    return () => clearTimeout(t);

  }, [onClose, type]);

  const styles =
    type === "error"
      ? "bg-red-50 border-red-200 text-red-800"
      : "bg-green-50 border-green-200 text-green-800";

  const iconName =
    type === "error"
      ? "alert-circle"
      : "check-circle";

  return (
    <div
      className={`fixed bottom-6 right-6 z-[60] max-w-sm border rounded-xl shadow-lg p-4 flex items-start gap-3 anim-slide-in-right ${styles}`}
    >
      <i
        data-lucide={iconName}
        className="w-5 h-5 flex-shrink-0 mt-0.5"
      ></i>

      <div className="flex-1 text-sm font-medium">
        {message}
      </div>

      <button
        onClick={onClose}
        className="opacity-60 hover:opacity-100 transition-opacity"
      >
        <i data-lucide="x" className="w-4 h-4"></i>
      </button>
    </div>
  );
};


// =========================
// CUSTOM BAR CHART
// =========================

const CustomBarChart = ({ data, formatCurrency }) => {

  const max = Math.max(
    ...data.map((d) => d.value),
    1
  );

  if (data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
        Sin datos para mostrar
      </div>
    );
  }

  return (
    <div className="h-48 w-full mt-2 flex items-end justify-around gap-2">

      {data.map((item, index) => (

        <div
          key={index}
          className="flex-1 h-full flex flex-col items-center group min-w-0"
        >

          <div className="flex-1 w-full flex items-end justify-center">

            <div
              className="w-full max-w-[40px] bg-[#1a8241] rounded-t transition-all duration-1000 ease-out relative hover:bg-green-600 cursor-pointer"
              style={{
                height: `${(item.value / max) * 100}%`,
                minHeight: item.value > 0 ? "4px" : "0"
              }}
            >

              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">

                {formatCurrency
                  ? new Intl.NumberFormat(
                      "es-CO",
                      {
                        style: "currency",
                        currency: "COP",
                        maximumFractionDigits: 0
                      }
                    ).format(item.value)
                  : item.value}

              </div>

            </div>

          </div>

          <span
            className="text-[10px] text-gray-500 mt-2 text-center w-full px-0.5 leading-tight whitespace-normal break-words"
            title={item.label}
          >
            {item.label}
          </span>

        </div>

      ))}

    </div>
  );
};


// =========================
// HORIZONTAL BAR CHART
// =========================

const HorizontalBarChart = ({ data }) => {

  const max = Math.max(
    ...data.map((d) => d.value),
    1
  );

  if (data.length === 0) {
    return (
      <div className="p-4 text-center text-gray-400 text-sm">
        No hay proveedores con informes aprobados.
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-4 mt-2 max-h-48 overflow-y-auto pr-2">

      {data.map((item, idx) => (

        <div key={idx} className="flex flex-col gap-1.5">

          <div className="flex justify-between text-[11px] font-bold text-gray-600 uppercase tracking-wide">

            <span
              className="truncate pr-2"
              title={item.label}
            >
              {item.label}
            </span>

            <span className="text-[#1a8241]">
              {item.value} {item.value === 1 ? "orden" : "órdenes"}
            </span>

          </div>

          <div className="w-full bg-gray-100 rounded-full h-2">

            <div
              className="bg-[#1a8241] h-2 rounded-full transition-all duration-1000"
              style={{
                width: `${(item.value / max) * 100}%`
              }}
            ></div>

          </div>

        </div>

      ))}

    </div>
  );
};


// =========================
// SEARCHABLE SELECT
// =========================

const SearchableSelect = ({
  name,
  options,
  defaultValue,
  required,
  className,
  onSelect
}) => {

  const [isOpen, setIsOpen] = useState(false);

  const [search, setSearch] = useState(
    defaultValue || ""
  );

  const wrapperRef = useRef(null);


  useEffect(() => {
    setSearch(defaultValue || "");
  }, [defaultValue]);


  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {

        setIsOpen(false);

        if (search && !options.includes(search)) {

          setSearch("");

          if (onSelect) {
            onSelect("");
          }
        }
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };

  }, [search, options, onSelect]);


  const filtered = options.filter((o) =>
    o.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className="relative" ref={wrapperRef}>

      <input
        type="text"
        name={name}
        required={required}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        className={className}
        autoComplete="off"
        placeholder="Escribe para buscar..."
      />

      {isOpen && filtered.length > 0 && (

        <ul className="absolute z-50 w-full bg-white border border-gray-300 shadow-2xl max-h-56 overflow-y-auto rounded-md mt-1 divide-y divide-gray-100">

          {filtered.map((opt, i) => (

            <li
              key={i}
              className="px-4 py-2 cursor-pointer hover:bg-green-50 hover:text-[#1a8241] text-sm text-gray-700 transition-colors"
              onMouseDown={(e) => {

                e.preventDefault();

                setSearch(opt);

                setIsOpen(false);

                if (onSelect) {
                  onSelect(opt);
                }

              }}
            >
              {opt}
            </li>

          ))}

        </ul>

      )}

      {isOpen && search && filtered.length === 0 && (

        <div className="absolute z-50 w-full bg-white border border-red-200 shadow-xl p-3 text-sm text-red-500 rounded-md mt-1 text-center font-medium">

          Opción no encontrada en la lista.

        </div>

      )}

    </div>
  );
};

