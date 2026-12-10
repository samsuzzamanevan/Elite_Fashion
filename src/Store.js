import { configureStore } from '@reduxjs/toolkit'
import  information  from './CounterSlice'

export const store = configureStore({
  reducer: {
    name:information
  }
})