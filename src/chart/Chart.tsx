import React from 'react';
import { Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GroupGrid from './components/GroupGrid';
import GroupChart from './components/GroupChart';
import { genres, years, countries } from './groupdata';
import type { tGroup } from './groupdata';

type tSelect = "Жанр" | "Год" | "Страна";

function Chart() {
    const [group, setGroup] = React.useState<tSelect>("Жанр");
    const [groupData, setGroupData] = React.useState<tGroup>(genres);

    const handleChange = (event: SelectChangeEvent) => {
        const value = event.target.value as tSelect;
        setGroup(value);
        
        if (value === "Жанр") {
            setGroupData(genres);
        } else if (value === "Год") {
            setGroupData(years);
        } else if (value === "Страна") {
            setGroupData(countries);
        }
    };

    return (
        <div>
            <Navbar active="3" />
            
            <Box sx={{ width: "200px", m: "20px auto" }}>
                <FormControl fullWidth>
                    <InputLabel>Группировать по</InputLabel>
                    <Select
                        id="select-group"
                        value={group}
                        label="Группировать по"
                        onChange={handleChange}
                    >
                        <MenuItem value="Жанр">Жанру</MenuItem>
                        <MenuItem value="Год">Году</MenuItem>
                        <MenuItem value="Страна">Стране</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            <GroupChart data={groupData} />
            <GroupGrid data={groupData} />
            <Footer />
        </div>
    );
}

export default Chart;