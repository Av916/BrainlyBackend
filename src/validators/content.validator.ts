import { z } from "zod"

export const createContentSchema = z.object({
    type: z.enum(["document", "tweet", "youtube", "link"]),
    link: z.string(),
    title: z.string(),
    tags: z.array(z.string()).min(1, "At least one tag is required")
})
