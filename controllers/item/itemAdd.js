const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });

const schema = {
  type: "object",
  required: ["listId", "name"],
  properties: {
    listId: { type: "string" },
    name: { type: "string" }
  },
  additionalProperties: false
};

module.exports = function itemAdd(req, res) {
  const validate = ajv.compile(schema);
  const valid = validate(req.body);

  if (!valid) {
    return res.status(400).json({
      error: "dtoIn is not valid",
      details: validate.errors
    });
  }

  return res.json(req.body);
};
