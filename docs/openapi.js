const errorSchema = {
  type: "object",
  properties: {
    error: { type: "string" },
  },
};

const userSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    email: { type: "string" },
    phone: { type: "string", nullable: true },
    user_photo: { type: "string", nullable: true },
    isGuest: { type: "boolean" },
  },
};

const sessionSchema = {
  type: "object",
  properties: {
    user: userSchema,
    accessToken: {
      type: "string",
    },
    refreshToken: {
      type: "string",
      description: "Save this on the phone. Send it in the body of POST /auth/refresh and POST /user/refresh.",
    },
    isNewUser: { type: "boolean" },
  },
};

export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Bus Booking API",
    version: "1.0.0",
    description:
      "To test protected routes, call POST /auth/guest with an empty body. Copy accessToken from the response, click Authorize, and paste it as the bearer token. No email or password is required. The token lasts 15 minutes. If it expires, call POST /auth/guest again or send the refreshToken to POST /auth/refresh. Email login and Google login return the same tokens. Bus search and bus details need no token. Ticket routes do.",
  },
  servers: [{ url: "/" }],
  tags: [
    { name: "Auth" },
    { name: "Buses" },
    { name: "Tickets" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      Error: errorSchema,
      Session: sessionSchema,
    },
  },
  paths: {
    "/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Create an email account",
        description: "Returns accessToken and refreshToken in the JSON body.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string", example: "Asha" },
                  email: { type: "string", example: "asha@email.com" },
                  password: { type: "string", example: "secret123" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Account created",
            content: { "application/json": { schema: sessionSchema } },
          },
          400: { description: "Missing or short password", content: { "application/json": { schema: errorSchema } } },
          409: { description: "Email already registered", content: { "application/json": { schema: errorSchema } } },
        },
      },
    },
    "/auth/guest": {
      post: {
        tags: ["Auth"],
        summary: "Continue as guest and get a test access token",
        description:
          "Creates a guest user with no email or password. Copy accessToken, then click Authorize and paste it. Use that token on GET /auth/me and POST /ticket/book.",
        responses: {
          200: {
            description: "Guest session. Copy accessToken into Authorize.",
            content: { "application/json": { schema: sessionSchema } },
          },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Log in with email and password",
        description: "Returns a new accessToken and refreshToken.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", example: "asha@email.com" },
                  password: { type: "string", example: "secret123" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Logged in", content: { "application/json": { schema: sessionSchema } } },
          401: { description: "Wrong email or password", content: { "application/json": { schema: errorSchema } } },
        },
      },
    },
    "/auth/google": {
      post: {
        tags: ["Auth"],
        summary: "Log in with Google",
        description:
          "Send the id_token from the Google sign-in button. Returns the same tokens as email login.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["id_token"],
                properties: {
                  id_token: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Logged in", content: { "application/json": { schema: sessionSchema } } },
          401: { description: "Google token rejected", content: { "application/json": { schema: errorSchema } } },
        },
      },
    },
    "/auth/refresh": {
      post: {
        tags: ["Auth"],
        summary: "Get a new access token",
        description: "Send the saved refresh token in the JSON body.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["refreshToken"],
                properties: {
                  refreshToken: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "New access token", content: { "application/json": { schema: sessionSchema } } },
          401: { description: "Missing, expired, or revoked session", content: { "application/json": { schema: errorSchema } } },
        },
      },
    },
    "/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Revoke the session",
        description: "Send the saved refresh token. The server forgets that session.",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  refreshToken: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Logged out",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { success: { type: "boolean" } },
                },
              },
            },
          },
        },
      },
    },
    "/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Current user",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Signed-in user",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { user: userSchema },
                },
              },
            },
          },
          401: { description: "No access token or unknown user", content: { "application/json": { schema: errorSchema } } },
          403: { description: "Access token expired", content: { "application/json": { schema: errorSchema } } },
        },
      },
    },
    "/bus/search": {
      get: {
        tags: ["Buses"],
        summary: "Search buses",
        parameters: [
          {
            name: "from",
            in: "query",
            required: true,
            schema: { type: "string", example: "Lucknow" },
          },
          {
            name: "to",
            in: "query",
            required: true,
            schema: { type: "string", example: "Delhi" },
          },
          {
            name: "date",
            in: "query",
            required: true,
            schema: { type: "string", example: "2026-11-08" },
          },
          {
            name: "type",
            in: "query",
            schema: {
              type: "string",
              enum: ["All", "A/C", "Non A/C", "Sleeper", "Seater"],
              default: "All",
            },
          },
        ],
        responses: {
          200: { description: "Matching buses" },
          400: { description: "Missing from, to, or date" },
        },
      },
    },
    "/bus/locations": {
      get: {
        tags: ["Buses"],
        summary: "Search cities",
        parameters: [
          {
            name: "search",
            in: "query",
            schema: { type: "string", example: "luck" },
          },
        ],
        responses: {
          200: { description: "Cities matching the query" },
        },
      },
    },
    "/bus/{busId}": {
      get: {
        tags: ["Buses"],
        summary: "Bus details",
        parameters: [
          {
            name: "busId",
            in: "path",
            required: true,
            schema: { type: "string", example: "bus_001" },
          },
        ],
        responses: {
          200: { description: "Bus" },
          404: { description: "Not found" },
        },
      },
    },
    "/ticket/book": {
      post: {
        tags: ["Tickets"],
        summary: "Book seats",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["busId", "date", "seatNumbers"],
                properties: {
                  busId: { type: "string", example: "bus_001" },
                  date: { type: "string", example: "2026-11-04" },
                  seatNumbers: {
                    type: "array",
                    items: { type: "number" },
                    example: [1, 2],
                  },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Booked" },
          401: { description: "No access token" },
          403: { description: "Access token expired" },
        },
      },
    },
    "/ticket/my-tickets": {
      get: {
        tags: ["Tickets"],
        summary: "Tickets for the signed-in user",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "status",
            in: "query",
            description:
              "Filter tickets. Past returns Completed and Cancelled. Latest bookings come first.",
            schema: {
              type: "string",
              enum: ["All", "Upcoming", "Past", "Completed", "Cancelled"],
              example: "Upcoming",
            },
          },
        ],
        responses: {
          200: { description: "All matching tickets, latest first" },
          401: { description: "No access token" },
          403: { description: "Access token expired" },
        },
      },
    },
  },
};
