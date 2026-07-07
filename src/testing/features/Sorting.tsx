import { List } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import type { tTasks } from '../quizData';
import { addList } from './quizSlice';
import SortableList from './SortableList';

//массив объектов {question:"sdasdjl", answer:"klsadk"}
interface ComponentProps {
  tasks: tTasks;
  index: number;
}

function Sorting({ tasks, index }: ComponentProps) {
  const dispatch = useDispatch();

  //извлекаю тока названия зданий (question)
  const items = tasks.map((item) => item.question);
  
  //делаем массив элементов в рандомном порядке
  const shuffledItems = [...items].sort(() => Math.random() - 0.5);

  // При создании задания — добавляем список в хранилище
  useEffect(() => {
    dispatch(addList({ index: index, items: shuffledItems }));
  }, []);  // пустой массив — выполняется один раз при монтировании

  return (
    <List>
      <SortableList index={index} answers={shuffledItems} />
    </List>
  );
}

export default Sorting;