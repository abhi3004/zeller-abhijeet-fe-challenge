import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/api';
import awsConfig from '../aws-config';

Amplify.configure({
  API: {
    GraphQL: {
      endpoint: awsConfig.aws_appsync_graphqlEndpoint!,
      region: awsConfig.aws_appsync_region,
      defaultAuthMode: 'apiKey',
      apiKey: awsConfig.aws_appsync_apiKey
    }
  }
});

export const client = generateClient();