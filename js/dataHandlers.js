const fetchData = async () => {

  try {

    const res = await fetch(
      GOOGLE_SHEETS_WEBAPP_URL
    );

    return await res.json();

  } catch (err) {

    console.error(err);

    return null;

  }

};


// =========================
// CREATE ORDER
// =========================

const createOrder = async (data) => {

  try {

    const res = await fetch(
      GOOGLE_SHEETS_WEBAPP_URL,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify(data)
      }
    );

    return await res.json();

  } catch (err) {

    console.error(err);

    throw err;

  }

};


// =========================
// UPDATE ORDER
// =========================

const updateOrder = async (data) => {

  try {

    const res = await fetch(
      GOOGLE_SHEETS_WEBAPP_URL,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify(data)
      }
    );

    return await res.json();

  } catch (err) {

    console.error(err);

    throw err;

  }

};


// =========================
// DELETE ORDER
// =========================

const deleteOrder = async (id) => {

  try {

    const res = await fetch(
      GOOGLE_SHEETS_WEBAPP_URL,
      {
        method: "DELETE",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify({ id })
      }
    );

    return await res.json();

  } catch (err) {

    console.error(err);

    throw err;

  }

};

