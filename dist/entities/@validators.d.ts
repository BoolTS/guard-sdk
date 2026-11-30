export declare const headersSchema: import("zod").ZodObject<{
    authorization: import("zod").ZodPipe<import("zod").ZodString, import("zod").ZodTransform<Readonly<{
        schema: string;
        token: string;
    }>, string>>;
}, import("zod/v4/core").$strip>;
