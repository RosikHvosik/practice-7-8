import { Checkbox, FormControl, FormControlLabel } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import type { tTasks } from '../quizData';
import { addList, setDraggedItems } from './quizSlice';

interface ComponentProps {
  tasks: tTasks;
  index: number;
}

function MultipleChoice({ tasks, index }: ComponentProps) {
  const dispatch = useDispatch();
  //массив выбраных
  const [selected, setSelected] = useState<string[]>([]);
  //варианты ответов
  const options = tasks.map((item) => item.question);

  useEffect(() => {
    dispatch(addList({ index: index, items: [] }));
  }, []);

  const handleChange = (option: string) => {
    const newSelected = selected.includes(option)
      ? selected.filter((item) => item !== option)
      : [...selected, option];
    setSelected(newSelected);
    // Сохраняем выбранные варианты в Redux
    dispatch(setDraggedItems({ index: index, items: newSelected }));
  };

  return (
    <FormControl>
      {options.map((option, idx) => (
        <FormControlLabel
          key={idx}
          control={
            <Checkbox
              checked={selected.includes(option)}
              onChange={() => handleChange(option)}
            />
          }
          label={option}
        />
      ))}
    </FormControl>
  );
}

export default MultipleChoice;