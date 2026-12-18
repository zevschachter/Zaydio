// Static file server for Deno Deploy. The handler lives in server.ts so tests
// can call it with a fixed clock.
import { handler } from "./server.ts";
import { startIndexNowCron } from "./indexnow.ts";

startIndexNowCron();
Deno.serve((req) => handler(req));
