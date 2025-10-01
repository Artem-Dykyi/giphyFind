export const GiftSearch = ({onSubmit, onChange, valueSearch}) => {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <input className="form-input" type="text" value={valueSearch} onChange={onChange} />
      <button className="btn" type="submit">Пошук</button>
    </form>
  );
};
