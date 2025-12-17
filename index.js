const TYPE = require("@extremejs/utils").TYPE

module.exports = function isFunction(value) {
  return typeof value === TYPE.FUNCTION
}