import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getText', (req) => {
  console.log(req);
  return 'Hello from my Forge backend!';
});

resolver.define('getIssue', async ({ context }) => {
  const key = context.extension.issue.key;
  const res = await api.asUser().requestJira(
    route`/rest/api/3/issue/${key}?fields=status`
  );
  if (!res.ok) throw new Error(`Jira error ${res.status}`);
  const data = await res.json();
  return `${data.key}: ${data.fields.status.name}`;
});

export const handler = resolver.getDefinitions();
