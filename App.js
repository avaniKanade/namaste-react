 const parent = React.createElement
 ("div", {id: "parent"},"I am parent",
    React.createElement("div", {id: "child1"}, [
      React.createElement("h1", {}, "I am h1 tag from child 1"),
      React.createElement("h1", {}, "I am h1 tag from child 1"),
    ]),
    React.createElement("div", {id: "child2"}, [
      React.createElement("h1", {}, "I am h1 tag from child 2"),
      React.createElement("h1", {}, "I am h1 tag from child 2"),
    ])
 );

 console.log(parent);
 const root = ReactDOM.createRoot(document.getElementById("root"));
 root.render(parent);
    
 
//  const heading = React.createElement
//  ("h1", {id: "heading"}, "Hello from React!");
//         const root = ReactDOM.createRoot(document.getElementById("root"));
//         root.render(heading);