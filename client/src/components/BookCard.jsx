import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
 const { dispatch } = useReadingList();
  return (
    <div className="book-card">
      <h3>{book.title}</h3>

      <p><strong>Author:</strong> {book.author}</p>

      <p><strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}</p>

      <p><strong>Available copies:</strong> {book.totalCopies}</p>

      <Link to={`/books/${book.id}`} className="details-button">
        View Details
      </Link>
      <button
  onClick={() =>
    dispatch({
      type: 'ADD_BOOK',
      payload: book,
    })
  }
>
  Add to Reading List
</button>
    </div>

    
  );
}

export default BookCard;