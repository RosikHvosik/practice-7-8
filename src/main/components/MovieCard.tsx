import Card from '@mui/material/Card'; 
import CardActions from '@mui/material/CardActions'; 
import CardContent from '@mui/material/CardContent'; 
import CardMedia from '@mui/material/CardMedia'; 
import Button from '@mui/material/Button'; 
import Typography from '@mui/material/Typography'; 
import Box from '@mui/material/Box'; 
import { styled } from '@mui/material/styles'; 
import { Link } from 'react-router-dom';
 
interface ComponentProps { 
    movie: { 
        id: number;
        Название: string; 
        Жанр: string;
        Страна: string;
        Год: number;
        Рейтинг: number;
        Режиссёр: string;
        Продолжительность: number;
    }; 
    index: number;
} 
 
const StyledTypography = styled(Typography)(({ theme }) => ({ 
    color: theme.palette.text.secondary, 
    textAlign: 'justify', 
    marginBottom: theme.spacing(1), 
})); 
 
function MovieCard({ movie, index }: ComponentProps) { 
    const isEven = index % 2 === 0; 
 
    return ( 
        <Card sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, mb: 2 }}> 
            {isEven && ( 
                <CardMedia 
                    component="img" 
                    sx={{ width: { xs: '100%', sm: 300 }, height: { xs: 200, sm: 'auto' } }} 
                    alt={movie.Название} 
                    image={`/images/movie${movie.id}.png`}
                    onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                    }}
                /> 
            )} 
             
            <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}> 
                <CardContent> 
                    <Typography gutterBottom variant="h5"> 
                        {movie.Название}
                    </Typography> 
                    <StyledTypography variant="body2">
                        <strong>Жанр:</strong> {movie.Жанр}
                    </StyledTypography>
                    <StyledTypography variant="body2">
                        <strong>Страна:</strong> {movie.Страна}
                    </StyledTypography>
                    <StyledTypography variant="body2">
                        <strong>Год:</strong> {movie.Год}
                    </StyledTypography>
                    <StyledTypography variant="body2">
                        <strong>Рейтинг:</strong> {movie.Рейтинг}
                    </StyledTypography>
                    <StyledTypography variant="body2">
                        <strong>Режиссёр:</strong> {movie.Режиссёр}
                    </StyledTypography>
                    <StyledTypography variant="body2">
                        <strong>Продолжительность:</strong> {movie.Продолжительность} мин
                    </StyledTypography>
                </CardContent> 
                <CardActions sx={{ justifyContent: isEven ? 'end' : 'start' }}> 
                    <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none' }}>
                        <Button size="small">Подробнее</Button>
                    </Link>
                </CardActions> 
            </Box> 
 
            {!isEven && ( 
                <CardMedia 
                    component="img" 
                    sx={{ width: { xs: '100%', sm: 300 }, height: { xs: 200, sm: 'auto' } }} 
                    alt={movie.Название} 
                    image={`/images/movie${movie.id}.png`}
                    onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                    }}
                /> 
            )} 
        </Card> 
    ); 
} 
 
export default MovieCard;