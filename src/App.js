import { useEffect, useState } from 'react';
import './App.css';
import "@blueprintjs/core/lib/css/blueprint.css";
import { Button, EditableText, InputGroup, Toaster } from '@blueprintjs/core';

const AppToast = Toaster.create({
  position: "top"
});

function App() {
  const [users, setUsers] = useState([]);
  const [newName, setName] = useState("");
  const [newEmail, setEmail] = useState("");
  const [newWebsite, setWebsite] = useState("");

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(json => setUsers(json));
  }, []);

  function addUser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if (!name || !email || !website) return;

    fetch('https://jsonplaceholder.typicode.com/users', {
      method: "POST",
      body: JSON.stringify({ name, email, website }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8"
      }
    })
      .then(res => res.json())
      .then(data => {
        setUsers([...users, data]);
        clearForm();
        AppToast.show({
          message: "User added successfully",
          intent: "success"
        });
      });
  }

  function onChangehandle(id, key, value) {
    setUsers(users =>
      users.map(user =>
        user.id === id ? { ...user, [key]: value } : user
      )
    );
  }

  function deleteUser(id) {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE"
    }).then(() => {
      setUsers(users => users.filter(user => user.id !== id));
      AppToast.show({
        message: "User deleted successfully",
        intent: "danger"
      });
    });
  }

  function updateUser(user) {
    fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`, {
      method: "PUT",
      body: JSON.stringify(user),
      headers: {
        "Content-Type": "application/json; charset=UTF-8"
      }
    }).then(() => {
      AppToast.show({
        message: "User updated successfully",
        intent: "primary"
      });
    });
  }

  function clearForm() {
    setName("");
    setEmail("");
    setWebsite("");
  }

  return (
    <div className="app-container">
      <div className="bp4-html-table modifier">
        <h1>User Management System</h1>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Website</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>
                  <EditableText
                    value={user.email}
                    onChange={value =>
                      onChangehandle(user.id, 'email', value)
                    }
                  />
                </td>
                <td>
                  <EditableText
                    value={user.website}
                    onChange={value =>
                      onChangehandle(user.id, 'website', value)
                    }
                  />
                </td>
                <td>
                  <Button
                    intent="warning"
                    onClick={() => updateUser(user)}
                  >
                    Update
                  </Button>
                  <Button
                    intent="danger"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td></td>
              <td>
                <InputGroup
                  value={newName}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter Name"
                />
              </td>
              <td>
                <InputGroup
                  value={newEmail}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter Email"
                />
              </td>
              <td>
                <InputGroup
                  value={newWebsite}
                  onChange={e => setWebsite(e.target.value)}
                  placeholder="Enter Website"
                />
              </td>
              <td>
                <Button intent="success" onClick={addUser}>
                  Add User
                </Button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default App;
