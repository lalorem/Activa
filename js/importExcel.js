const importExcelToFirestore = async () => {

  try {

    console.log("Leyendo Excel...");


    // =========================
    // READ FILE
    // =========================

    const response = await fetch(
      "./data/base.xlsx"
    );

    const arrayBuffer =
      await response.arrayBuffer();


    // =========================
    // XLSX
    // =========================

    const workbook =
      XLSX.read(arrayBuffer, {
        type: "array"
      });


    console.log(
      "Hojas:",
      workbook.SheetNames
    );


    // =========================
    // CONTRATOS
    // =========================

    const contratosSheet =
      workbook.Sheets[
        workbook.SheetNames[0]
      ];

    const contratos =
      XLSX.utils.sheet_to_json(
        contratosSheet
      );


    for (const contrato of contratos) {

      await db
        .collection("contratos")
        .add(contrato);

    }


    console.log(
      "Contratos importados"
    );


    // =========================
    // LISTAS
    // =========================

    const listasSheet =
      workbook.Sheets[
        workbook.SheetNames[1]
      ];

    const listas =
      XLSX.utils.sheet_to_json(
        listasSheet
      );


    for (const item of listas) {

      await db
        .collection("listas")
        .add(item);

    }


    console.log(
      "Listas importadas"
    );


    // =========================
    // ORDENES
    // =========================

    const ordenesSheet =
      workbook.Sheets[
        workbook.SheetNames[2]
      ];

    const ordenes =
      XLSX.utils.sheet_to_json(
        ordenesSheet
      );


    for (const orden of ordenes) {

      await db
        .collection("ordenes")
        .add(orden);

    }


    console.log(
      "Órdenes importadas"
    );


    console.log(
      "IMPORTACIÓN TERMINADA"
    );

  } catch (err) {

    console.error(err);

  }

};


// =========================
// RUN IMPORT
// =========================

importExcelToFirestore();

