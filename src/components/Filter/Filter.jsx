import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../../redux/filtersSlice';
import { selectNameFilter } from '../../redux/filtersSlice';
import css from './Filter.module.css';

export default function Filter() {
    const dispatch = useDispatch();
    const filter = useSelector(selectNameFilter);

    return (
        <label className={css.label}>
            Find contacts by name
            <input
                type="text"
                className={css.input}
                value={filter}
                onChange={e => dispatch(changeFilter(e.target.value))}
                placeholder="Search contacts..."
            />
        </label>
    );
}