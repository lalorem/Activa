const {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback
} = React;


// =========================
// PARSE NUM
// =========================

const parseNum = (val) => {
  return parseFloat(
    (val || "")
      .toString()
      .replace(/\./g, "")
  ) || 0;
};


// =========================
// FORMATEAR FECHA
// =========================

const formatDateForInput = (val) => {

  if (!val) return "";

  let str = String(val).trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(str.substring(0, 10))) {
    return str.substring(0, 10);
  }

  let parts = str.split(/[\/\-]/);

  if (parts.length === 3 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
  }

  let d = new Date(val);

  if (!isNaN(d.getTime())) {
    return d.toISOString().split("T")[0];
  }

  return str;
};


// =========================
// SAFE PARSE NUM
// =========================

const safeParseNum = (val) => {

  if (val === null || val === undefined || val === "") {
    return 0;
  }

  let cleanStr = val
    .toString()
    .replace(/[$ \s]/g, "");

  if (cleanStr.includes(",")) {

    cleanStr = cleanStr
      .replace(/\./g, "")
      .replace(",", ".");

  } else if ((cleanStr.match(/\./g) || []).length >= 1) {

    const lastDotIndex = cleanStr.lastIndexOf(".");

    if (cleanStr.length - lastDotIndex === 4) {
      cleanStr = cleanStr.replace(/\./g, "");
    }
  }

  return parseFloat(cleanStr) || 0;
};


// =========================
// FORMATEAR NÚMEROS
// =========================

const formatNum = (num) => {
  return new Intl.NumberFormat("es-CO")
    .format(Math.round(num));
};

