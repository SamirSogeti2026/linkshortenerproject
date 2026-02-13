---
description: Read this before implementing data mutations and server actions in the project.
---

# Server Actions & Data Mutation

This document covers all conventions for data mutations and server actions in the Link Shortener project.

## Core Principle

All data mutations in the app **MUST** be implemented via **Server Actions**. This ensures secure, type-safe data handling and keeps sensitive logic on the server.

## Error Handling

- Server actions **MUST NOT** throw errors
- Server actions **MUST** return an object with either an `error` or `success` property
- Error responses should include a descriptive error message
- Success responses should include any relevant data
- Example return types:
  ```typescript
  type ActionResult<T = null> = 
    | { error: string }
    | { success: true; data?: T };
  ```

## Server Action Files

- Server action files **MUST** be named `action.ts`
- Server action files **MUST** be colocated in the same directory as the client component that calls them
- Example structure:
  ```
  components/
    my-component/
      my-component.tsx      (client component)
      action.ts             (server action)
  ```

## Calling Server Actions

- Server actions **MUST** be called from **client components** only
- Use the `"use server"` directive at the top of `action.ts`
- Import and invoke server actions from the client component as needed

## Type Safety & Validation

- All data passed to server actions **MUST** have appropriate **TypeScript types**
- Do **NOT** use the `FormData` TypeScript type for server action parameters
- All input data **MUST** be validated using **Zod** before any database operations
- Example:
  ```typescript
  import { z } from "zod";
  
  const CreateLinkSchema = z.object({
    url: z.string().url(),
    title: z.string().min(1),
  });
  
  export async function createLink(data: z.infer<typeof CreateLinkSchema>) {
    const validated = CreateLinkSchema.parse(data);
    // proceed with database operations
  }
  ```

## Authentication Check

- Every server action **MUST** check for a logged-in user before performing any database operations
- Use Clerk's `auth()` or similar authentication utilities to verify the user
- Return an error object if the user is not authenticated
- Example:
  ```typescript
  import { auth } from "@clerk/nextjs/server";
  
  export async function createLink(data: CreatLinkInput) {
    const { userId } = await auth();
    if (!userId) {
      return { error: "User not authenticated" };
    }
    // proceed with database operations
  }
  ```

## Database Operations

- Database operations **MUST** be performed via **helper functions** located in the `/data` directory
- Server actions **MUST NOT** directly use Drizzle ORM queries
- Helper functions wrap Drizzle queries and provide type-safe, reusable database interactions
- Example server action:
  ```typescript
  export async function createLink(data: CreateLinkInput) {
    const { userId } = await auth();
    if (!userId) return { error: "Not authenticated" };
    
    const validated = CreateLinkSchema.parse(data);
    const result = await createLinkInDatabase(userId, validated);
    return { success: true, data: result };
  }
  ```
- The helper function `createLinkInDatabase` would be defined in `/data/links.ts` and contain the actual Drizzle query

## Summary Checklist

- [ ] Data mutation logic uses a server action
- [ ] Server action file is named `action.ts`
- [ ] Server action file is colocated with the calling client component
- [ ] All inputs have proper TypeScript types (not `FormData`)
- [ ] All inputs are validated with Zod
- [ ] Authentication is checked before database operations
- [ ] Database operations are delegated to `/data` helper functions
- [ ] Server action does NOT directly import or use Drizzle

*Last Updated: February 13, 2026*
