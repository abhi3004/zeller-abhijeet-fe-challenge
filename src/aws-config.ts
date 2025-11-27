const awsConfig = {
  aws_appsync_graphqlEndpoint: process.env.REACT_APP_AWS_APPSYNC_GRAPHQL_ENDPOINT || '',
  aws_appsync_region: process.env.REACT_APP_AWS_APPSYNC_REGION || 'us-east-1',
  aws_appsync_authenticationType: (process.env.REACT_APP_AWS_APPSYNC_AUTHENTICATION_TYPE || 'API_KEY') as 'API_KEY',
  aws_appsync_apiKey: process.env.REACT_APP_AWS_APPSYNC_API_KEY || '',
};

export default awsConfig;