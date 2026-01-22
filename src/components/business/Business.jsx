function Business({
  image,
  name,
  address,
  city,
  state,
  zipcode,
  category,
  rating,
  reviewCount,
}) {
  return (
    <>
      <div>
        <img src={image}></img>
        <h1>{name}</h1>
      </div>
      <div>
        <div>
          <h3>{address}</h3>
          <p>{city}</p>
          <p>{state}</p>
          <p>{zipcode}</p>
        </div>
        <div>
          <p>{category}</p>
          <p>{rating}</p>
          <p>{reviewCount}</p>
        </div>
      </div>
    </>
  );
}

export default Business;
