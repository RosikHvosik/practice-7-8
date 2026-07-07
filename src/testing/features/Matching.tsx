import { Grid, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import type { tTasks } from '../quizData';
import SortableList from './SortableList';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { addList } from './quizSlice';

//массив объектов {question:"sdasdjl", answer:"klsadk"}
interface ComponentProps {
  tasks: tTasks;
  index: number;
}

function Matching({ tasks, index }: ComponentProps) {
  const dispatch = useDispatch();

  // Перемешиваем ответы в случайном порядке
  //извлекаю тока ответы
  const answers = tasks.map((item) => item.answer);
  
  //делаем массив ответов в рандомном порядке 
  const shuffledAnswers = [...answers].sort(() => Math.random() - 0.5);

  // При создании задания — добавляем список ответов в хранилище
  useEffect(() => {
    dispatch(addList({ index: index, items: shuffledAnswers }));
  }, []);  // пустой массив — выполняется один раз при монтировании

  return (
    <Grid container spacing={2}>
      {/* Левая колонка — вопросы */}
      <Grid size={6}>
        <List>
          {tasks.map((item, idx) => (
            <ListItem key={idx}>
              <ListItemButton
                sx={{
                  border: '1px solid gray',
                  borderRadius: '5px',
                  textAlign: 'right',
                }}
              >
                <ListItemText primary={item.question} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Grid>

      {/* Правая колонка — ответы с перетаскиванием */}
      <Grid size={6}>
        <SortableList index={index} answers={shuffledAnswers} />
      </Grid>
    </Grid>
  );
}

export default Matching;