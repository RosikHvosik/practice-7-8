import { Box, Button, Container, Typography } from '@mui/material';
import { quiz } from '../quizData';
import Matching from './Matching';
import Sorting from './Sorting';
import SingleChoice from './SingleChoise';
import MultipleChoice from './MultipleChoise';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store';
import { resetLists } from './quizSlice';

function Quiz() {
    const [showResults, setShowResults] = useState(false);
    const dispatch = useDispatch();

    // Читаем текущие порядки ответов из Redux
    const lists = useSelector((state: RootState) => state.lists.lists);

    const handleCheck = () => {
        setShowResults(true);
    };

    const handleReset = () => {
        setShowResults(false);
        dispatch(resetLists());
        window.location.reload();
    };

    // Функция подсчёта правильных ответов для сопоставления (тип M)
    const getCorrectCountMatching = (quizIndex: number) => {
        const correctAnswers = quiz[quizIndex].tasks.map((t) => t.answer);
        const userAnswers = lists[quizIndex] || [];
        
        let count = 0;
        for (let i = 0; i < correctAnswers.length; i++) {
            if (correctAnswers[i] === userAnswers[i]) {
                count++;
            }
        }
        return count;
    };

    // Функция подсчёта правильных ответов для сортировки (тип S)
    const getCorrectCountSorting = (quizIndex: number) => {
        const tasks = quiz[quizIndex].tasks;
        const userAnswers = lists[quizIndex] || [];
        
        let count = 0;
        for (let i = 0; i < tasks.length; i++) {
            // Находим, какой элемент стоит на позиции i у пользователя
            const userItem = userAnswers[i];
            // Находим правильный порядок этого элемента (answer = "1", "2" и т.д.)
            const correctOrder = tasks.find(t => t.question === userItem)?.answer;
            if (correctOrder === String(i + 1)) {
                count++;
            }
        }
        return count;
    };

    // Функция подсчёта для выбора одного или нескольких вариантов (SC и MC)
    const getCorrectCountChoice = (quizIndex: number) => {
        const tasks = quiz[quizIndex].tasks;
        const userAnswers = lists[quizIndex] || [];
        let count = 0;
        // Считаем сколько правильных ответов выбрал пользователь
        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].answer === 'true' && userAnswers.includes(tasks[i].question)) {
                count++;
            }
        }
        return count;
    };

    // Выбираем функцию проверки по типу задания
    const getCorrectCount = (quizIndex: number) => {
        const type = quiz[quizIndex].type;
        if (type === 'M') {
            return getCorrectCountMatching(quizIndex);
        } else if (type === 'S') {
            return getCorrectCountSorting(quizIndex);
        } else {
            // SC и MC — одна логика проверки
            return getCorrectCountChoice(quizIndex);
        }
    };

    // Общее количество правильных ответов (для отображения результатов)
    const getTotal = (quizIndex: number) => {
        const type = quiz[quizIndex].type;
        if (type === 'SC' || type === 'MC') {
            // Для выбора считаем только количество правильных вариантов
            return quiz[quizIndex].tasks.filter(t => t.answer === 'true').length;
        }
        return quiz[quizIndex].tasks.length;
    };

    return (
        <Container maxWidth="md">
            {quiz.map((item, index) => (
                <Box key={item.id} component="section" sx={{ m: 2, p: 2 }}>
                    <Typography variant="h5" gutterBottom>
                        {index + 1}. {item.title}
                    </Typography>
                    {/* Выбираем компонент по типу задания */}
                    {item.type === 'M' ? (
                        <Matching index={index} tasks={item.tasks} />
                    ) : item.type === 'S' ? (
                        <Sorting index={index} tasks={item.tasks} />
                    ) : item.type === 'SC' ? (
                        <SingleChoice index={index} tasks={item.tasks} />
                    ) : (
                        <MultipleChoice index={index} tasks={item.tasks} />
                    )}
                </Box>
            ))}

            <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 4 }}>
                <Button variant="contained" onClick={handleCheck}>
                    Проверить
                </Button>
                <Button variant="contained" onClick={handleReset}>
                    Начать снова
                </Button>
            </Box>

            {/* Результаты */}
            {showResults && (
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                    <Typography variant="h4" gutterBottom>
                        Результаты теста
                    </Typography>
                    {quiz.map((item, index) => {
                        const correct = getCorrectCount(index);
                        const total = getTotal(index);
                        return (
                            <Typography key={item.id} variant="body1">
                                Задание {index + 1}.{' '}
                                {correct === total
                                    ? 'Все ответы верные.'
                                    : `Верных ответов: ${correct}.`}
                            </Typography>
                        );
                    })}
                </Box>
            )}
        </Container>
    );
}

export default Quiz;