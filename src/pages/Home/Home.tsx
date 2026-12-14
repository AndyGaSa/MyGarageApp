import { LocalStorageTypes } from "@/models";
import { addCars } from "@/redux/states/cars";
import { getLocalStorage } from "@/utils";
import { Alert, Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { CarsTable } from "./components";
import { CreateForm } from "./components/CreateForm";

export interface HomeInterface {}

const Home: React.FC<HomeInterface> = () => {
  const dispatch = useDispatch();
  const [addForm, setAddForm] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const handleAddForm = () => setAddForm(!addForm);

  /**
   * We're using the fetch API to make a GET request to the Seat Cars API, then we're converting the
   * response to JSON and finally we're dispatching the addCars action with the JSON data as the payload
   */
  const loadDataFromAPI = async () => {
    try {
      const data = await fetch("https://cars-api.andygarcia.dev/cars", {
        method: "GET",
      });
      if (!data.ok) throw new Error(`Cars API responded ${data.status}`);
      const jsonData = await data.json();
      if (!Array.isArray(jsonData)) throw new Error("Unexpected cars data");
      dispatch(addCars(jsonData));
    } catch {
      /* Show a message instead of an endless progress bar / console error. */
      setLoadError(true);
    }
  };

  /* Checking if there is any data in the local storage. If there is no data, it will fetch data from
  the API. */
  useEffect(() => {
    let cachedCars: unknown = null;
    try {
      const raw = getLocalStorage(LocalStorageTypes.CARS);
      cachedCars = raw ? JSON.parse(raw) : null;
    } catch {
      cachedCars = null;
    }

    /* Refetch when there is no usable cache (missing, corrupt or empty). */
    if (!Array.isArray(cachedCars) || cachedCars.length === 0) {
      loadDataFromAPI();
    }
  }, []);

  /* A React component that is returning the cars tables and a button that toggles the addForm state. */
  return (
    <>
      <Button
        type="button"
        onClick={() => {
          handleAddForm();
        }}
        variant="contained"
        sx={{ mt: 1, mb: 2 }}
      >
        {!addForm ? "Add a new car" : " Close form"}
      </Button>
      {addForm ? <CreateForm /> : null}
      {loadError ? (
        <Alert severity="error" sx={{ mb: 2, textAlign: "left" }}>
          Could not load the cars list. Check your connection and reload the
          page.
        </Alert>
      ) : null}
      <CarsTable />
    </>
  );
};

export default Home;
