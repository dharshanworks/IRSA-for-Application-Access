const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  UpdateCommand,
} = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({
  region: "us-east-1",
});

const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = "Customer";

async function putCustomer(customer) {
  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: customer,
    })
  );
}

async function getCustomer(customerId) {
  const result = await docClient.send(
    new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        customerId,
      },
    })
  );

  return result.Item;
}

async function updateCustomer(customerId, name, city) {
  await docClient.send(
    new UpdateCommand({
      TableName: TABLE_NAME,
      Key: {
        customerId,
      },
      UpdateExpression: "SET #n = :n, city = :c",
      ExpressionAttributeNames: {
        "#n": "name",
      },
      ExpressionAttributeValues: {
        ":n": name,
        ":c": city,
      },
    })
  );
}

module.exports = {
  putCustomer,
  getCustomer,
  updateCustomer,
};