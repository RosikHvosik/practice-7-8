import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: '#f5f5f5',
                p: 3,
                mt: 4,
                textAlign: 'center',
            }}
        >
            <Typography variant="body2" color="text.secondary">
                КиноТоп — лучшие фильмы мира
            </Typography>
        </Box>
    );
}

export default Footer;