import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import Container from '@mui/material/Container';
import React from 'react';
import type { tGroup } from '../groupdata';
import SettingChart from './SettingChart';

interface GroupChartProps {
    data: tGroup;
}

function GroupChart({ data }: GroupChartProps) {
    const [series, setSeries] = React.useState({
        'Максимальный рейтинг': true,
        'Средний рейтинг': false,
        'Минимальный рейтинг': false,
    });

    const [isBar, setIsBar] = React.useState(true);

    const chartSetting = {
        yAxis: [{ label: 'Рейтинг' }],
        height: 400,
    };

    const seriesY = Object.entries(series)
        .filter(item => item[1] === true)
        .map(item => ({
            dataKey: item[0],
            label: item[0],
        }));

    const isSingleSeries = seriesY.length === 1;

    return (
        <Container maxWidth="lg">
            <SettingChart
                series={series}
                setSeries={setSeries}
                isBar={isBar}
                setIsBar={setIsBar}
            />
            
            {isBar ? (
                <BarChart
                    dataset={data}
                    xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
                    series={seriesY.map(s => ({
                        ...s,
                        barLabel: isSingleSeries ? 'value' as const : undefined,
                    }))}
                    slotProps={{
                        legend: {
                            position: { vertical: 'bottom', horizontal: 'center' },
                        },
                    }}
                    {...chartSetting}
                />
            ) : (
                <LineChart
                    dataset={data}
                    xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
                    series={seriesY}
                    slotProps={{
                        legend: {
                            position: { vertical: 'bottom', horizontal: 'center' },
                        },
                    }}
                    {...chartSetting}
                />
            )}
        </Container>
    );
}

export default GroupChart;