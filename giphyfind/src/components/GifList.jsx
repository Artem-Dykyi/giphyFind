export const GiftList = ({ gifts }) => {
  return (
    <ul className="gift-list">
      {gifts.map((gif) => (
        <li className="list-item" key={gif.id}>
          <h2 className="list-title">{gif.title}</h2>
          <img src={gif.images.fixed_height.url} alt={gif.title} />
        </li>
      ))}
    </ul>
  );
};