// Lab 5 in-memory routes, kept so the ch5 checks keep working.
module.exports = function Lab5Routes(app) {
  let todos = [
    { id: 1, title: "Build the HTTP server", completed: false },
    { id: 2, title: "Create REST routes", completed: true },
    { id: 3, title: "Deploy to Render", completed: false },
  ];

  const assignment = { id: 1, title: "RESTful Web APIs", grade: 100 };
  const moduleObject = { id: 1, name: "Lab 5: HTTP Servers" };

  app.get("/lab5/welcome", (req, res) => {
    res.send("Welcome to Lab 5");
  });

  app.get("/lab5/add/:a/:b", (req, res) => {
    res.json(Number(req.params.a) + Number(req.params.b));
  });

  app.get("/lab5/subtract/:a/:b", (req, res) => {
    res.json(Number(req.params.a) - Number(req.params.b));
  });

  app.get("/lab5/multiply/:a/:b", (req, res) => {
    res.json(Number(req.params.a) * Number(req.params.b));
  });

  app.get("/lab5/divide/:a/:b", (req, res) => {
    res.json(Number(req.params.a) / Number(req.params.b));
  });

  app.get("/lab5/calculator", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    let result = a + b;
    if (req.query.operation === "subtract") result = a - b;
    if (req.query.operation === "multiply") result = a * b;
    if (req.query.operation === "divide") result = a / b;
    res.json(result);
  });

  app.get("/lab5/assignment", (req, res) => res.json(assignment));
  app.get("/lab5/assignment/title", (req, res) => res.send(assignment.title));
  app.get("/lab5/assignment/grade", (req, res) => res.json(assignment.grade));
  app.get("/lab5/module", (req, res) => res.json(moduleObject));
  app.get("/lab5/module/name", (req, res) => res.send(moduleObject.name));

  app.get("/lab5/todos", (req, res) => {
    if (req.query.completed === "true") {
      return res.json(todos.filter((todo) => todo.completed));
    }
    res.json(todos);
  });
  app.get("/lab5/todos/:id", (req, res) => {
    const todo = todos.find((item) => item.id === Number(req.params.id));
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.json(todo);
  });
  app.post("/lab5/todos", (req, res) => {
    const todo = { id: Date.now(), title: req.body.title || "New Todo", completed: false, ...req.body };
    todos.push(todo);
    res.json(todo);
  });
  app.put("/lab5/todos/:id", (req, res) => {
    const index = todos.findIndex((todo) => todo.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ message: "Todo not found" });
    todos[index] = { ...todos[index], ...req.body };
    res.json(todos[index]);
  });
  app.delete("/lab5/todos/:id", (req, res) => {
    const index = todos.findIndex((todo) => todo.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ message: "Todo not found" });
    todos.splice(index, 1);
    res.sendStatus(200);
  });
};
