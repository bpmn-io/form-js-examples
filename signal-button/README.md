# form-js Signal Button Example

A support ticket form uses a signal button to ask its host application for the
latest team roster. The host listens for `signal` and checks the event's
`name` for `update-roster`. It reads who's available in the mock CRM and
re-imports the schema with the event's `data` and the updated assignee options.
Like submission data, the event's `data` excludes hidden answers.

![Support ticket with assignee options loaded from the CRM roster](./docs/screenshot.png)

## Run

From the repository root:

```sh
npm ci
npm start --workspace signal-button
```

In the form, select **Escalate to L2/L3 support** and choose a team. Change who
is available in the CRM panel, then click **Update team roster from CRM**.
Choose an available assignee, click **Send**, then click **Next ticket**.
