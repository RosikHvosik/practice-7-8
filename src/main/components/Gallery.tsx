import { Box } from '@mui/material';
import { Link } from 'react-router-dom';
import movies from '../../data';

const galleryMovies = [
    movies.find(m => m.id === 1)!, // Тёмный рыцарь — широкая
    movies.find(m => m.id === 2)!, // Крёстный отец — узкая
    movies.find(m => m.id === 3)!, // Бо Джек — узкая
    movies.find(m => m.id === 4)!, // F1 — широкая
].filter(Boolean);

function Gallery() {
    const [wide1, narrow1, narrow2, wide2] = galleryMovies;

    return (
        <Box sx={{ p: 2 }}>
            {/* Ряд 1: широкая + узкая */}
            <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                <Box sx={{ flex: '2 1 60%', height: 300, overflow: 'hidden', borderRadius: 2 }}>
                    <Link to={`/movie/${wide1.id}`}>
                        <img 
                            src={`/images/movie${wide1.id}.png`} 
                            alt={wide1.Название}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                    </Link>
                </Box>
                <Box sx={{ flex: '1 1 35%', height: 300, overflow: 'hidden', borderRadius: 2 }}>
                    <Link to={`/movie/${narrow1.id}`}>
                        <img 
                            src={`/images/movie${narrow1.id}.png`} 
                            alt={narrow1.Название}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                    </Link>
                </Box>
            </Box>

            {/* Ряд 2: узкая + широкая */}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ flex: '1 1 35%', height: 300, overflow: 'hidden', borderRadius: 2 }}>
                    <Link to={`/movie/${narrow2.id}`}>
                        <img 
                            src={`/images/movie${narrow2.id}.png`} 
                            alt={narrow2.Название}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                    </Link>
                </Box>
                <Box sx={{ flex: '2 1 60%', height: 300, overflow: 'hidden', borderRadius: 2 }}>
                    <Link to={`/movie/${wide2.id}`}>
                        <img 
                            src={`/images/movie${wide2.id}.png`} 
                            alt={wide2.Название}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                    </Link>
                </Box>
            </Box>
        </Box>
    );
}

export default Gallery;