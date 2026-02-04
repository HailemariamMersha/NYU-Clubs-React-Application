const Club = (props) => {
  const m = props.members.map((member) => (
        <dd >{member}</dd>
      
      ))
  return (
    <div>
      <dt onClick={props.handleClick}>{props.club}</dt>
      {m}
      {props.currentlyOpen && (
        <form onSubmit={props.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="member name"
          />
          <button type="submit">Add member</button>
        </form>
      )}
    </div>
  );
};

export default Club;
