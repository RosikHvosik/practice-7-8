import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import React from 'react';

type tSeries = {
    'Максимальный рейтинг': boolean;
    'Средний рейтинг': boolean;
    'Минимальный рейтинг': boolean;
}

interface SettingChartProps {
    series: tSeries;
    setSeries: React.Dispatch<React.SetStateAction<tSeries>>;
    isBar: boolean;
    setIsBar: React.Dispatch<React.SetStateAction<boolean>>;
}

function SettingChart({ series, setSeries, isBar, setIsBar }: SettingChartProps) {
    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSeries({
            ...series,
            [event.target.name]: event.target.checked,
        });
    };

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setIsBar(event.target.value === 'bar');
    };

    return (
        <Stack
            direction="row"
            divider={<Divider orientation="vertical" flexItem />}
            spacing={4}
            sx={{ m: '20px 0', justifyContent: 'center'}}
        >
            {/* Тип диаграммы */}
            <FormControl>
                <FormLabel>Тип диаграммы:</FormLabel>
                <RadioGroup
                    name="group-radio"
                    value={isBar ? 'bar' : 'line'}
                    onChange={handleRadioChange}
                >
                    <FormControlLabel
                        value="bar"
                        control={<Radio checked={isBar} />}
                        label="Гистограмма"
                    />
                    <FormControlLabel
                        value="line"
                        control={<Radio checked={!isBar} />}
                        label="Линейная"
                    />
                </RadioGroup>
            </FormControl>

            {/* Ряды данных */}
            <FormControl>
                <FormLabel>На диаграмме показать:</FormLabel>
                
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={series['Максимальный рейтинг']}
                            onChange={handleCheckboxChange}
                            name="Максимальный рейтинг"
                        />
                    }
                    label="максимальный рейтинг"
                />
                
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={series['Средний рейтинг']}
                            onChange={handleCheckboxChange}
                            name="Средний рейтинг"
                        />
                    }
                    label="средний рейтинг"
                />
                
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={series['Минимальный рейтинг']}
                            onChange={handleCheckboxChange}
                            name="Минимальный рейтинг"
                        />
                    }
                    label="минимальный рейтинг"
                />
            </FormControl>
        </Stack>
    );
}

export default SettingChart;