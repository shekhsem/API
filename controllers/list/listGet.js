const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });

const schema = {
  type: "object",
  required: ["id"],
  properties: {
    id: { type: "string" }
  },
  additionalProperties: false
};

module.exports = function listGet(req, res) {
  const validate = ajv.compile(schema);
  const valid = validate(req.query); // GET → query

  if (!valid) {
    return res.status(400).json({
      error: "dtoIn is not valid",
      details: validate.errors
    });
  }

  return res.json(req.query);
};
