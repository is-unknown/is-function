const TYPE = require("@extremejs/utils").TYPE
const isEq = require("@10xly/strict-equals")
const typeOf = require("es-typeof")

module.exports = function isFunction(value) {
  return isEq(typeOf(value), TYPE.FUNCTION)
}