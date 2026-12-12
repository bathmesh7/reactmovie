function Search(props) {
  return (
    <>
      <div className="vasanth">
        <input type="text" placeholder="Search..." id="java" />
      </div>

      <button
        onClick={() => {
          props.getinput(document.getElementById("java").value);
        }}
      >
        Search
      </button>
    </>
  );
}

export default Search;
