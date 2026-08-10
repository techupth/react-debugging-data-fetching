// import { useState } from "react";
// export default function UsernameForm() {
//   const [username, setUsername] = useState("");
//   function handleSubmit(e) {
//     e.preventDefault();
//     alert(`Submitted: ${username}`);
//   }
//   return (
//     <form onSubmit={handleSubmit}>
//       <label>
//         Username
//         <input
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           placeholder="Enter username"
//         />
//       </label>
//       <button type="submit">Submit</button>
//     </form>
//   );
// }

import { useState } from "react";
export default function UsernameForm() {
  const [username, setUsername] = useState("");
  //ใส่เงื่อนไขในฟังก์ชัน เพิ่มตาม Assignment

  const isInValid = username.trim().length < 3;

  function handleSubmit(e) {
    e.preventDefault();

    if (isInValid) {
      return;
    }

    alert(`Submitted: ${username}`);

    setUsername("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <label>
        Username
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
        />
      </label>

      {isInValid && <p>Username must be at least 3 characters long.</p>}

      <button type="submit" disabled={isInValid}>
        Submit
      </button>
    </form>
  );
}
