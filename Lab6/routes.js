const { randomUUID } = require("crypto");
const mongoose = require("mongoose");
const TodoModel = require("./model");

const READY_STATES = ["disconnected", "connected", "connecting", "disconnecting"];

module.exports = function Lab6Routes(app) {
  const status = (req, res) => {
    const readyState = mongoose.connection.readyState;
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    res.json({
      mongo: readyState === 1,
      mongoose: READY_STATES[readyState] || "unknown",
      readyState,
      database: mongoose.connection.name || null,
      connectionString: configured ? "configured" : "not set",
      note: configured
        ? "DATABASE_CONNECTION_STRING is configured"
        : "DATABASE_CONNECTION_STRING not set; using local fallback mongodb://127.0.0.1:27017/kambaz",
    });
  };

  const findTodos = async (req, res) => {
    const filter = {};
    if (req.query.completed !== undefined) filter.completed = req.query.completed === "true";
    res.json(await TodoModel.find(filter));
  };

  const findTodoById = async (req, res) => {
    const todo = await TodoModel.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.json(todo);
  };

  const createTodo = async (req, res) => {
    const { _id, id, ...rest } = req.body;
    const todo = await TodoModel.create({ title: "New Todo", completed: false, ...rest, _id: randomUUID() });
    res.json(todo);
  };

  const updateTodo = async (req, res) => {
    const { _id, id, ...updates } = req.body;
    const todo = await TodoModel.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true });
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.json(todo);
  };

  const deleteTodo = async (req, res) => {
    const result = await TodoModel.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ message: "Todo not found" });
    res.json(result);
  };

  // Served under both /lab6 and /api/lab6.
  for (const base of ["/lab6", "/api/lab6"]) {
    app.get(`${base}/status`, status);
    app.get(`${base}/todos`, findTodos);
    app.post(`${base}/todos`, createTodo);
    app.get(`${base}/todos/:id`, findTodoById);
    app.put(`${base}/todos/:id`, updateTodo);
    app.delete(`${base}/todos/:id`, deleteTodo);
  }
};
