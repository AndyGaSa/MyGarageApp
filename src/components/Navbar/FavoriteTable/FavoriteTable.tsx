/* A component that displays the favorite cars. */
import { Car } from "@/models";
import { removeFavorite } from "@/redux/states";
import { AppStore } from "@/redux/store";
import { Delete } from "@mui/icons-material";
import { Box, IconButton, Typography, useMediaQuery } from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

export interface FavoriteTableInterface {}

const FavoriteTable: React.FC<FavoriteTableInterface> = () => {
  const pageSize = 5;
  const dispatch = useDispatch();
  const stateFavorites = useSelector((store: AppStore) => store.favorites);
  /* Same mobile treatment as the cars table: all five columns, headers
     included, must fit inside the dialog without horizontal scrolling. */
  const isMobile = useMediaQuery("(max-width:600px)");

  /**
   * The function takes a car as an argument, and then dispatches an action to remove that car from the
   * favorites list
   * @param {Car} car - Car - this is the car object that is passed in from the map function.
   */
  const handleClick = (car: Car) => {
    dispatch(removeFavorite(car));
  };

  /* Defining the columns of the table. */
  const colums: GridColDef<Car>[] = [
    {
      field: "actions",
      sortable: false,
      headerName: "",
      width: isMobile ? 42 : 50,
      minWidth: isMobile ? 42 : 50,
      renderCell: (params: GridRenderCellParams) => (
        <IconButton
          color="secondary"
          aria-label={`Remove ${params.row.name} from favorites`}
          onClick={() => handleClick(params.row)}
          sx={isMobile ? { padding: "6px" } : undefined}
        >
          <Delete />
        </IconButton>
      ),
    },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      minWidth: isMobile ? 80 : 130,
      renderCell: (params: GridRenderCellParams) => <>{params.value}</>,
    },
    {
      field: "category",
      headerName: "Categories",
      flex: 1,
      minWidth: isMobile ? 76 : 100,
      renderCell: (params: GridRenderCellParams) => <>{params.value}</>,
    },
    {
      field: "company",
      headerName: "Company",
      flex: 0.9,
      minWidth: isMobile ? 64 : 100,
      renderCell: (params: GridRenderCellParams) => <>{params.value}</>,
    },
    {
      field: "CV",
      headerName: "Horsepower",
      flex: 1,
      minWidth: isMobile ? 88 : 110,
      renderCell: (params: GridRenderCellParams) => <>{params.value}</>,
    },
  ];

  /* Rendering the table. */
  return (
    <DataGrid
      rows={stateFavorites}
      columns={colums}
      slots={{
        noRowsOverlay: () => (
          <Box
            sx={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 2,
              textAlign: "center",
            }}
          >
            <Typography variant="body2">
              No favorite cars yet. Tick the Fav box of a car to add it here.
            </Typography>
          </Box>
        ),
      }}
      disableColumnSelector
      disableColumnMenu={isMobile}
      disableColumnResize={isMobile}
      disableRowSelectionOnClick
      autoHeight
      getRowHeight={isMobile ? () => "auto" : undefined}
      sx={{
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
      initialState={{ pagination: { paginationModel: { pageSize } } }}
      pageSizeOptions={[pageSize]}
      getRowId={(row: any) => row.id}
    />
  );
};

export default FavoriteTable;
