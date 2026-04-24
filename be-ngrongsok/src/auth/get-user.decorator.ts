import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Decorator to get the authenticated user from the request
 * Must be used after AuthGuard has attached the user to the request
 *
 * @example
 * @Post()
 * create(@GetUser() user: User) {}
 *
 * @example with specific property
 * @Post()
 * create(@GetUser('id') userId: string) {}
 */
export const GetUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    console.log('GetUser Decorator - User from request:', user);
    return data ? user?.[data] : user;
  },
);
