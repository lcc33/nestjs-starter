import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Usage in a controller:
//   @GetUser()          → returns the full user object
//   @GetUser('id')      → returns just user.id
//   @GetUser('email')   → returns just user.email
export const GetUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    return data ? user?.[data] : user;
  },
);
