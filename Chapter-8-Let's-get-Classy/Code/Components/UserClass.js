import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      userInfo: {
        name: "Loading...",
        location: "Loading...",
      },
      count1: 0,
      count2: 0,
    };

    //console.log(this.props);
    //console.log(this.props.name + " " + "Child constructor");
  }

  async componentDidMount() {
    // const timer = setInterval(() => {
    //   console.log("NAMASTE REACT!!!");
    // }, 1000);

    const data = await fetch("https://api.github.com/users/rajkumar-2k-dev");

    const json = await data.json();
    console.log(json);
    this.setState({
      userInfo: json,
    });

    //console.log(this.props.name + " " + "Child componentDidMount");
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.count1 !== prevState.count1) {
    }
    if (this.state.count2 !== prevState.count2) {
    }
    //console.log(this.props.name + " " + "Child componentDidUpdate");
  }

  componentWillMount() {
    //clearInterval(this.timer);
    //console.log(this.props.name + " " + "Child componentWillMount");
  }

  render() {
    const { name, location, avatar_url, bio } = this.state.userInfo;
    //console.log(this.props.name + " " + "Child render");

    return (
      <div className="user-card">
        <img src={avatar_url} alt="profile" className="user-image" />

        <h2>{name}</h2>

        <h3>📍 {location}</h3>

        <p>{bio}</p>
      </div>
    );
  }
}

export default UserClass;

/****
 * ---- MOUNTING  ---
 *
 * Constructor (dummy)
 * Render (dummy)
 *     <HTML Dummy>
 *
 * Component Did Mount
 *    <API Call>
 *    <this.setState>  --> State variable is updated
 *
 *
 * ---- UPDATE
 *
 *    render(API data)
 *    <HTML API date>
 *    component did update
 *
 *
 */
