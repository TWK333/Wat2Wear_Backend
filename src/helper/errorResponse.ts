import {
  BadRequestException,
  HttpStatus,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';

export const handleErrorResponse = (error) => {
  if (error.status === HttpStatus.UNPROCESSABLE_ENTITY) {
    throw new UnprocessableEntityException(
      error.response?.message ?? 'An error occured',
    );
  }
  if (error.status === HttpStatus.BAD_REQUEST) {
    throw new BadRequestException(
      error.response?.message ?? 'An error occured',
    );
  }
  if (error.status === HttpStatus.NOT_FOUND) {
    throw new NotFoundException(error.response?.message ?? 'An error occured');
  }
  throw new BadRequestException(error.response?.message ?? 'An error occured');
};
