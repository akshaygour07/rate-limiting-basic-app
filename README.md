# Rate Limiting Basic App

A small NestJS + TypeScript project that demonstrates a custom rate limiter using an interceptor and in-memory storage.

## Features

- Limits each user to `5` requests in `10` seconds by default
- Returns `429 Too Many Requests` when the limit is exceeded
- Identifies users using the `x-user-id` header
- Supports reusable rate limiting across multiple routes
- Supports custom per-route limits with `@RateLimit(...)`
- Cleans up expired request entries from memory

## Tech

- NestJS
- TypeScript
- In-memory `Map` for request tracking

## Environment Variables

Create a `.env` file like this:

```env
PORT=3000
RATE_LIMIT_DEFAULT=5
RATE_LIMIT_WINDOW_MS=10000
RATE_LIMIT_FAST=2
RATE_LIMIT_FAST_WINDOW_MS=5000
```

## Run The Project

```bash
npm install
npm run start:dev
```

The app runs on:

```bash
http://localhost:3000
```

## Routes

### `GET /`

- Header required: `x-user-id`
- Default rate limit: `5` requests in `10` seconds

Example:

```bash
GET http://localhost:3000/
x-user-id: user-1
```

### `GET /fast`

- Header required: `x-user-id`
- Custom rate limit: `2` requests in `5` seconds

Example:

```bash
GET http://localhost:3000/fast
x-user-id: user-1
```

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
