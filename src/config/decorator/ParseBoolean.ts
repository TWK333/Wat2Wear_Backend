/**
 * Custom decorator to parse boolean values from string.
 * This is due to boolean passed as string in request body and @Type(() => Boolean) is not able to parse it.
 * Github issue: https://github.com/typestack/class-transformer/issues/676
 */
import { Transform } from 'class-transformer';

const booleanMapper = new Map([
  ['undefined', undefined],
  ['null', null],
  ['true', true],
  ['false', false],
  ['1', true],
  ['0', false],
  ['yes', true],
  ['no', false],
]);

export const ParseBoolean = () =>
  Transform(({ value }) => {
    return booleanMapper.get(value.toString()); // Added toString() as passing true false from frontend will get undefined
  });
