import express from "express";

const app = express();
app.use(express.json());

// Routes (to be implemented — see packages/api/src/routes/)
// app.use("/deals", dealsRouter);
// app.use("/users", usersRouter);
// app.use("/webhooks/stellar", stellarWebhookRouter);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`HOLITER API listening on :${PORT}`));

export default app;
