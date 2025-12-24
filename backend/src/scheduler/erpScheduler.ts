import cron from "node-cron";
import { processERPQueue } from "../services/erpRetry.service.js";

export const startERPScheduler = () => {
  cron.schedule("* * * * *", async () => {
    await processERPQueue();
  });
};
