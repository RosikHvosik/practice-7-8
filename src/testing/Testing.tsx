import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Container, Typography } from '@mui/material';
import Quiz from "./features/Quiz";

function Testing() {
  return (
    <div>
      <Navbar active="4" />
      <Container maxWidth="md" sx={{ mt: 4, minHeight: '60vh' }}>
        <Typography variant="h6" gutterBottom>
          Задания на перетаскивание элементов
        </Typography>
        <Quiz />
      </Container>
      <Footer />
    </div>
  );
}

export default Testing;