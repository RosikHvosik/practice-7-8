import { useParams, Link } from 'react-router-dom';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Container, Typography, Box, Breadcrumbs } from "@mui/material";
import movies from "../data";

function MoviePage() {
    const { id } = useParams();
    const movie = movies.find(m => m.id === Number(id));

    if (!movie) {
        return (
            <Container>
                <Navbar active="1" />
                <Typography variant="h6" sx={{ mt: 4 }}>
                    Фильм не найден
                </Typography>
                <Link to="/">Вернуться на главную</Link>
                <Footer />
            </Container>
        );
    }

    const extendedDescription = [
        `${movie.Название} — выдающийся представитель жанра ${movie.Жанр.toLowerCase()}, снятый в ${movie.Страна} режиссёром ${movie.Режиссёр}. Премьера состоялась в ${movie.Год} году. Фильм длится ${movie.Продолжительность} минут и заслужил рейтинг ${movie.Рейтинг} по версии IMDb, что делает его одним из лучших в своём жанре.`,
        `Картина получила признание как зрителей, так и критиков благодаря мастерской режиссуре, сильному сценарию и блестящей игре актёров. ${movie.Режиссёр} удалось создать атмосферу, которая погружает зрителя с первых кадров и не отпускает до финальных титров.`,
        `Фильм исследует глубокие человеческие эмоции и переживания, поднимая важные темы, которые остаются актуальными и по сей день. Кинокритики отмечают, что это одна из лучших работ в фильмографии режиссёра.`,
        `За годы с момента выхода картина стала настоящей классикой мирового кинематографа. Её изучают в киношколах, цитируют в поп-культуре, а саундтрек и отдельные сцены вошли в золотой фонд истории кино. Неудивительно, что ${movie.Название} рекомендуют к просмотру все любители качественного кино.`,
    ];

    return (
        <div>
            <Navbar active="1" />
            
            <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
                <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
                    <Link to="/" style={{ textDecoration: 'none', color: '#1976d2' }}>
                        ГЛАВНАЯ
                    </Link>
                    <Typography color="text.primary">
                        {movie.Название}
                    </Typography>
                </Breadcrumbs>

                <Typography variant="h4" sx={{ textAlign: 'center', my: 3, color: '#666' }}>
                    {movie.Название}
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                    <img 
                        src={`/images/movie${movie.id}.png`} 
                        alt={movie.Название} 
                        style={{ maxWidth: '100%', height: 'auto', maxHeight: '500px' }}
                        onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                        }}
                    />
                </Box>

                <Box sx={{ 
                    textAlign: "left", 
                    lineHeight: 1.8, 
                    columnCount: { xs: 1, md: 2 }, 
                    columnGap: '40px',
                    mb: 3
                }}>
                    <Typography variant="body1" sx={{ mb: 1, textIndent: '2em' }}>
                        <strong>Жанр:</strong> {movie.Жанр}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1, textIndent: '2em' }}>
                        <strong>Страна:</strong> {movie.Страна}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1, textIndent: '2em' }}>
                        <strong>Режиссёр:</strong> {movie.Режиссёр}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1, textIndent: '2em' }}>
                        <strong>Год:</strong> {movie.Год}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1, textIndent: '2em' }}>
                        <strong>Продолжительность:</strong> {movie.Продолжительность} мин
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1, textIndent: '2em' }}>
                        <strong>Рейтинг IMDb:</strong> {movie.Рейтинг}
                    </Typography>
                </Box>

                <Box sx={{ 
                    textAlign: "justify", 
                    lineHeight: 1.6, 
                    columnCount: { xs: 1, md: 2 }, 
                    columnGap: '40px'
                }}>
                    {extendedDescription.map((paragraph, index) => (
                        <Typography key={index} variant="body1" sx={{ mb: 2, textIndent: '2em' }}>
                            {paragraph}
                        </Typography>
                    ))}
                </Box>
            </Container>
            
            <Footer />
        </div>
    );
}

export default MoviePage;