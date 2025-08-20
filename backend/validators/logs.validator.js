import * as z from "zod";

const newLogsValidator = z.object({
  event: z.string().min(1).max(100),
  value: z.number().min(0),
});

export default newLogsValidator;
