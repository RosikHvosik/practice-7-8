import { Container } from "@mui/material";
import movies from "../../data";
import { DataGrid } from "@mui/x-data-grid";
import type { GridRowsProp, GridColDef } from "@mui/x-data-grid";
import { ruRU } from '@mui/x-data-grid/locales';

function MoviesGrid() {
    const rows: GridRowsProp = movies;
    const columns: GridColDef[] = [
        { field: 'Название', headerName: 'Название', flex: 1.5 },
        { field: 'Жанр', headerName: 'Жанр', flex: 1 },
        { field: 'Страна', headerName: 'Страна', flex: 0.8 },
        { field: 'Режиссёр', headerName: 'Режиссёр', flex: 1.2 },
        { field: 'Год', headerName: 'Год', flex: 0.6 },
        { field: 'Продолжительность', headerName: 'Длительность (мин)', flex: 1 },
        { field: 'Рейтинг', headerName: 'Рейтинг', flex: 0.7 },
    ];

    return (
        <Container maxWidth="xl" sx={{ height: '700px', mt: '20px' }}>
            <DataGrid
                localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
                showToolbar={true}
                rows={rows}
                columns={columns}
            />
        </Container>
    );
}

export default MoviesGrid;