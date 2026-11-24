import React from 'react';
import axios from 'axios';

class UserList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      isLoading: true,
      error: null
    };
  }

  fetchDataWithThen = () => {
    axios.get('http://localhost:3000/api/users/')
      .then(response => {
        this.setState({ users: response.data, isLoading: false });
      })
      .catch(error => {
        this.setState({ error: error.message, isLoading: false });
      });
  }

  fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/users/');
      this.setState({ users: response.data, isLoading: false });
    }
    catch(error) {
      this.setState({ error: error.message, isLoading: false });
    }
  }

  componentDidMount() {
    this.fetchData();
  }


  render() {
    const { users, isLoading, error } = this.state;

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    );
  }
}

export default UserList;
