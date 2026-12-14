import { Car } from "@/models";
import { addFavorite } from "@/redux/states";
import { AppStore } from "@/redux/store";
import { Checkbox, useMediaQuery } from "@mui/material";
import LinearProgress from "@mui/material/LinearProgress";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
export interface CarsTableInterface {}

const CarsTable: React.FC<CarsTableInterface> = () => {
  const [selectedCars, setSelectedCars] = useState<Car[]>([]);
  const pageSize = 5;
  const dispatch = useDispatch();
  const stateCars = useSelector((store: AppStore) => store.cars);
  const favoriteCars = useSelector((store: AppStore) => store.favorites);
  /* On small screens every column (including Fav) must fit without
     horizontal scrolling, so minimum widths shrink and the column menu
     (which eats header space) is disabled. */
  const isMobile = useMediaQuery("(max-width:600px)");

  const findCar = (car: Car) => !!selectedCars.find((c) => c.id === car.id);
  const filterCar = (car: Car) => selectedCars.filter((c) => c.id !== car.id);

  /**
   * If the car is already in the selectedCars array, then filter it out, otherwise add it to the array
   * @param {Car} car - Car - the car that was selected
   */
  const handleChange = (car: Car) => {
    const filteredCars = findCar(car) ? filterCar(car) : [...selectedCars, car];
    dispatch(addFavorite(filteredCars));
    setSelectedCars(filteredCars);
  };

  /* Defining the columns of the table. */
  const columns: GridColDef<Car>[] = [
    {
      field: "name",
      headerName: "Name",
      flex: 1.3,
      minWidth: isMobile ? 92 : 150,
      renderCell: (params: GridRenderCellParams) => <>{params.value}</>,
    },
    {
      field: "category",
      headerName: "Categories",
      flex: 1,
      minWidth: isMobile ? 80 : 150,
      renderCell: (params: GridRenderCellParams) => <>{params.value}</>,
    },
    {
      field: "company",
      headerName: "Company",
      flex: 0.9,
      minWidth: isMobile ? 68 : 150,
      renderCell: (params: GridRenderCellParams) => <>{params.value}</>,
    },
    {
      field: "actions",
      sortable: false,
      headerName: "Fav",
      width: isMobile ? 46 : 70,
      minWidth: isMobile ? 46 : 50,
      align: "center",
      headerAlign: "center",
      renderCell: (params: GridRenderCellParams) => (
        <Checkbox
          size="small"
          checked={findCar(params.row)}
          onChange={() => handleChange(params.row)}
          slotProps={{
            input: { "aria-label": `Mark ${params.row.name} as favorite` },
          }}
        />
      ),
    },
  ];

  /* A hook that is called after every render. It only
 calls the callback if the favoriteCars state have changed. */
  useEffect(() => {
    setSelectedCars(favoriteCars);
  }, [favoriteCars]);

  /* Rendering the table. */
  return (
    <DataGrid
      slots={{
        noRowsOverlay: () => <LinearProgress />,
      }}
      disableColumnSelector
      disableColumnMenu={isMobile}
      disableColumnResize={isMobile}
      disableRowSelectionOnClick
      autoHeight
      getRowHeight={isMobile ? () => "auto" : undefined}
      getRowId={(row: any) => row.id}
      initialState={{ pagination: { paginationModel: { pageSize } } }}
      pageSizeOptions={[pageSize]}
      rows={stateCars}
      columns={columns}
      sx={{
        background: "white",
        opacity: 0.98,
        width: "100%",
        "& .MuiDataGrid-cellEmpty": { display: "none" },
        ...(isMobile && {
          fontSize: 13,
          "& .MuiDataGrid-cellEmpty": { display: "none" },
          "& .MuiDataGrid-cell": {
            padding: "6px",
            display: "flex",
            alignItems: "center",
            whiteSpace: "normal",
            lineHeight: 1.35,
            overflowWrap: "anywhere",
          },
          "& .MuiDataGrid-columnHeader": { padding: "0 6px" },
          "& .MuiDataGrid-columnHeaderTitle": { fontSize: 13 },
          /* Columns fit on mobile; forbid the phantom horizontal scroll
             caused by the last header separator. */
          "& .MuiDataGrid-virtualScroller": { overflowX: "hidden" },
        }),
      }}
    />
  );
};

export default CarsTable;
