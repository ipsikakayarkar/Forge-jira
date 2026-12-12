import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [data, setData] = useState(null);
  const [issue, setIssue] = useState(null);

  useEffect(() => {
    invoke('getText', { example: 'my-invoke-variable' }).then(setData);
    invoke('getIssue')
      .then(setIssue)
      .catch(() => setIssue('Could not load work item'));
  }, []);

  return (
    <>
      <Text>Hello from Ipsika's frontend!</Text>
      <Text>{data ?? 'Loading...'}</Text>
      <Text>{issue ?? 'Loading...'}</Text>
    </>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);