import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from 'react';

// Create the reading list context
const ReadingListContext = createContext();

// Initial state restored from localStorage
const getInitialState = () => {
  try {
    const savedList = localStorage.getItem('readingList');
    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error('Could not restore reading list:', error);
    return [];
  }
};

// Reducer handles reading list actions
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      if (state.some((book) => book.id === action.payload.id)) {
        return state;
      }

      return [...state, action.payload];

    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload);

    case 'CLEAR_LIST':
      return [];

    default:
      return state;
  }
}

// Provider component
export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    getInitialState
  );

  // Persist reading list whenever it changes
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

// Custom hook for accessing the reading list
export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      'useReadingList must be used inside ReadingListProvider'
    );
  }

  return context;
}