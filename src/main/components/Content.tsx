import { Box, Card, CardContent, Typography, Button, Grid } from '@mui/material';
import { Link } from 'react-router-dom';
import movies from '../../data';

const cardMovies = [
    movies.find(m => m.id === 4)!,   // F1 — большая карточка с картинкой сверху
    movies.find(m => m.id === 5)!,   // Бо Джек — картинка снизу
    movies.find(m => m.id === 1)!,   // Тёмный рыцарь — картинка сверху
    movies.find(m => m.id === 6)!,   // Бесподобный мистер Фокс — горизонтальная
    movies.find(m => m.id === 4)!,   // F1 — горизонтальная
    movies.find(m => m.id === 11)!,  // Форрест Гамп — горизонтальная
    movies.find(m => m.id === 2)!,   // Крёстный отец — горизонтальная
].filter(Boolean);

function Content() {
    const [bigCard, colCard1, colCard2, ...horizontalCards] = cardMovies;

    const getMovieDescription = (movie: typeof movies[0], isShort: boolean = false) => {
        const baseText = `${movie.Жанр}, ${movie.Страна}, ${movie.Год} год. Рейтинг: ${movie.Рейтинг}. Режиссёр: ${movie.Режиссёр}. Продолжительность: ${movie.Продолжительность} мин.`;
        if (isShort) return baseText;
        return `${baseText} Фильм получил признание зрителей и критиков по всему миру. Одна из лучших работ в жанре ${movie.Жанр.toLowerCase()}. Рекомендуется к просмотру всем любителям качественного кино.`;
    };

    return (
        <Box sx={{ p: 2 }}>
            {/* Контейнер на всю ширину без ограничений */}
            <Grid container spacing={2} sx={{ height: '100%' }}>
                {/* Колонка 1 — большая карточка */}
                <Grid size={{ xs: 12, md: 3 }} sx={{ display: 'flex' }}>
                    <Card sx={{ 
                        width: '100%',
                        display: 'flex', 
                        flexDirection: 'column', 
                        bgcolor: '#f5f5f5', 
                        border: '1px solid', 
                        borderColor: 'divider' 
                    }}>
                        <Box sx={{ height: 150, overflow: 'hidden', p: 2, pb: 0, flexShrink: 0 }}>
                            <img 
                                src={`/images/movie${bigCard.id}.png`} 
                                alt={bigCard.Название}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                            />
                        </Box>
                        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                            <Typography variant="h6" align="center" gutterBottom>
                                {bigCard.Название}
                            </Typography>
                            <Typography variant="body2" sx={{ flexGrow: 1, textAlign: 'justify' }}>
                                {getMovieDescription(bigCard)}
                            </Typography>
                        </CardContent>
                        <Box sx={{ p: 2, pt: 0, mt: 'auto' }}>
                            <Link to={`/movie/${bigCard.id}`} style={{ textDecoration: 'none' }}>
                                <Button variant="contained" size="small">Подробнее</Button>
                            </Link>
                        </Box>
                    </Card>
                </Grid>

                {/* Колонка 2 — две карточки вертикально, выровненные по высоте */}
                <Grid size={{ xs: 12, md: 3 }} sx={{ display: 'flex' }}>
                    <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: 2, 
                        width: '100%',
                        height: '100%' 
                    }}>
                        {/* Карточка 1 */}
                        <Card sx={{ 
                            flex: 1, 
                            display: 'flex', 
                            flexDirection: 'column', 
                            bgcolor: '#f5f5f5', 
                            border: '1px solid', 
                            borderColor: 'divider',
                            minHeight: 0
                        }}>
                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <Typography variant="h6" align="center" gutterBottom>
                                    {colCard1.Название}
                                </Typography>
                                <Typography variant="body2" sx={{ flexGrow: 1, textAlign: 'justify' }}>
                                    {getMovieDescription(colCard1)}
                                </Typography>
                            </CardContent>
                            <Box sx={{ height: 100, overflow: 'hidden', p: 2, pt: 0, flexShrink: 0 }}>
                                <img 
                                    src={`/images/movie${colCard1.id}.png`} 
                                    alt={colCard1.Название}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                />
                            </Box>
                            <Box sx={{ p: 2, pt: 0, display: 'flex', justifyContent: 'flex-end', mt: 'auto' }}>
                                <Link to={`/movie/${colCard1.id}`} style={{ textDecoration: 'none' }}>
                                    <Button variant="contained" size="small">Подробнее</Button>
                                </Link>
                            </Box>
                        </Card>

                        {/* Карточка 2 */}
                        <Card sx={{ 
                            flex: 1, 
                            display: 'flex', 
                            flexDirection: 'column', 
                            bgcolor: '#f5f5f5', 
                            border: '1px solid', 
                            borderColor: 'divider',
                            minHeight: 0
                        }}>
                            <Box sx={{ height: 100, overflow: 'hidden', p: 2, pb: 0, flexShrink: 0 }}>
                                <img 
                                    src={`/images/movie${colCard2.id}.png`} 
                                    alt={colCard2.Название}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                />
                            </Box>
                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <Typography variant="h6" align="center" gutterBottom>
                                    {colCard2.Название}
                                </Typography>
                                <Typography variant="body2" sx={{ flexGrow: 1, textAlign: 'justify' }}>
                                    {getMovieDescription(colCard2)}
                                </Typography>
                            </CardContent>
                            <Box sx={{ p: 2, pt: 0, mt: 'auto' }}>
                                <Link to={`/movie/${colCard2.id}`} style={{ textDecoration: 'none' }}>
                                    <Button variant="contained" size="small">Подробнее</Button>
                                </Link>
                            </Box>
                        </Card>
                    </Box>
                </Grid>

                {/* Колонка 3 — 4 горизонтальные карточки */}
                <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex' }}>
                    <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: 2, 
                        width: '100%',
                        height: '100%' 
                    }}>
                        {horizontalCards.slice(0, 4).map((movie, idx) => (
                            <Card key={movie.id} sx={{ 
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                bgcolor: '#f5f5f5', 
                                border: '1px solid', 
                                borderColor: 'divider',
                                minHeight: 0
                            }}>
                                <Grid container spacing={2} sx={{ p: 2, alignItems: 'center' }}>
                                    <Grid size={{ xs: 12, md: 4 }} sx={{ 
                                        order: { xs: 1, md: idx % 2 === 0 ? 3 : 1 },
                                        display: 'flex', 
                                        justifyContent: 'center', 
                                        alignItems: 'center',
                                        maxHeight: 80,
                                        overflow: 'hidden'
                                    }}>
                                        <img 
                                            src={`/images/movie${movie.id}.png`} 
                                            alt={movie.Название}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 8 }} sx={{ 
                                        order: { xs: 2, md: idx % 2 === 0 ? 1 : 2 },
                                        display: 'flex', 
                                        flexDirection: 'column',
                                        justifyContent: 'center'
                                    }}>
                                        <Typography variant="subtitle1" align="center" gutterBottom>
                                            {movie.Название}
                                        </Typography>
                                        <Typography variant="body2" sx={{ textAlign: 'justify' }}>
                                            {getMovieDescription(movie, true)}
                                        </Typography>
                                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                                            <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none' }}>
                                                <Button variant="contained" size="small">Подробнее</Button>
                                            </Link>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Card>
                        ))}
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}

export default Content;