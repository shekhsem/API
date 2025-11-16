const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });

const schema = {
  type: "object",
  required: ["listId"],
  properties: {
    listId: { type: "string" }
  },
  additionalProperties: false
};

module.exports = function memberList(req, res) {
  const validate = ajv.compile(schema);
  const valid = validate(req.query); // GET → query params

  if (!valid) {
    return res.status(400).json({
      error: "dtoIn is not valid",
      details: validate.errors
    });
  }

  return res.json(req.query);
};
