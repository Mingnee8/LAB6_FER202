import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedAnswers: {}, // key: questionIndex, value: selected answer
};

export const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setAnswer: (state, action) => {
      const { questionIndex, answer } = action.payload;
      state.selectedAnswers[questionIndex] = answer;
    },
    resetQuiz: (state) => {
      state.selectedAnswers = {};
    }
  }
});

export const { setAnswer, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;
