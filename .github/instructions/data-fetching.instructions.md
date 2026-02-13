---
description: read this file to understand how to fetch data in this project.
---
# Data Fetching Guidelines
In this project, we use Next.js 16's App Router, which provides powerful data fetching capabilities. Below are the guidelines for fetching data in different contexts.

## Server Components for Data Fetching
For server-side data fetching, ALWAYS use Server Components. NEVER use Client Components for fetching data. 

Data Fetching Methods
ALWAYS use the helper functions provided in the /data directory for data fetching. NEVER fetching data directly in your components. This ensures consistency and maintainability across the codebase.

All helper functions in the /data directory should une drizzle ORM for database interactions. 
