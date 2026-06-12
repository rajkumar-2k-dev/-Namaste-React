import React from "react";
import User from "./User";
import UserClass from "./UserClass";

class About extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      showUser: false,
    };

    //console.log("Parent constructor");
  }

  toggleUserDetails = () => {
    this.setState({
      showUser: !this.state.showUser,
    });
  };

  componentDidMount() {
    //console.log("Parent componentDidMount");
  }

  componentDidUpdate() {
    //console.log("Parent componentDidMount");
  }

  componentWillMount() {
    //console.log("Parent componentWillMount");
  }

  render() {
    //console.log("Parent render");
    return (
      <div className="about-page">
        <div className="about-container">
          <h1>🍔 About Food Ordering App</h1>

          <h3>This is a simple food ordering application built using React.</h3>

          <p>
            Users can browse restaurants, explore menus, and search for their
            favorite food items easily.
          </p>

          <p>
            The app demonstrates concepts like Components, Props, State,
            Lifecycle Methods, API Integration, and Routing.
          </p>

          <button className="view-btn" onClick={this.toggleUserDetails}>
            {this.state.showUser ? "Hide User Details" : "View User Details"}
          </button>
        </div>

        {this.state.showUser && (
          <div className="user-info">
            <UserClass name="First" location="Sathyamangalam" />
          </div>
        )}
      </div>
    );
  }
}

export default About;
