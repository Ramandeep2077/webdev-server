const { randomUUID } = require("crypto");
const model = require("./model");

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const findAllUsers = () => model.find();
const findUsersByRole = (role) => model.find({ role });
const findUsersByPartialName = (partialName) => {
  const regex = new RegExp(escapeRegex(partialName), "i");
  return model.find({ $or: [{ firstName: { $regex: regex } }, { lastName: { $regex: regex } }] });
};
const findUserById = (userId) => model.findById(userId);
const findUserByUsername = (username) => model.findOne({ username });
const findUserByCredentials = (username, password) => model.findOne({ username, password });
const createUser = async (user) => {
  const created = await model.create({ ...user, _id: randomUUID() });
  return model.findById(created._id); // re-read so the password is not returned
};
const updateUser = (userId, user) => {
  const { _id, ...updates } = user;
  return model.updateOne({ _id: userId }, { $set: updates });
};
const deleteUser = (userId) => model.deleteOne({ _id: userId });

module.exports = {
  findAllUsers,
  findUsersByRole,
  findUsersByPartialName,
  findUserById,
  findUserByUsername,
  findUserByCredentials,
  createUser,
  updateUser,
  deleteUser,
};
