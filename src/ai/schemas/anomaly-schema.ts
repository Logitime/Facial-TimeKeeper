import { z } from "zod";

const AnomalySchema = z.object({
    logIndex: z.number().describe("The index of the log entry in the original data that this anomaly refers to."),
    severity: z.enum(["low", "medium", "high"]).describe("The severity of the anomaly."),
    reason: z.string().describe("A concise explanation of why this event is considered an anomaly."),
});

export const AnomalyListSchema = z.object({
  anomalies: z.array(AnomalySchema),
});

export type Anomaly = z.infer<typeof AnomalySchema>;
export type AnomalyList = z.infer<typeof AnomalyListSchema>;
