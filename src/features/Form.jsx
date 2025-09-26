import { useSelector, useDispatch } from "react-redux";
import { setName, setEmail, resetForm, saved, Forms } from "./formSlice";

export default function Form() {
  const { name, email, saved: savedLists } = useSelector(Forms);
  const dispatch = useDispatch();

  const handleForm = (e) => {
    e.preventDefault();
    alert(`submit: ${name}, ${email}`);
    dispatch(saved({ name, email }));
    dispatch(resetForm());
  };
  return (
    <>
      <form onSubmit={handleForm}>
        <input
          type="text"
          onChange={(e) => dispatch(setName(e.target.value))}
          value={name}
          placeholder="Enter name"
        />

        <input
          type="email"
          onChange={(e) => dispatch(setEmail(e.target.value))}
          value={email}
          placeholder="Enter email"
        />

        <button type="submit">Submit</button>
      </form>

      <ul>
        {savedLists.map((item, id) => (
          <li key={id}>
            {item.name} - {item.email}
          </li>
        ))}
      </ul>
    </>
  );
}
