import { Injectable } from '@nestjs/common';
import * as path from 'path';
import * as fg from 'fast-glob';
import { determinePath } from '../helper/determinePath';

@Injectable()
export class EnumsService {
  constructor() {}

  async getAllEnums() {
    const basePath = path.join(process.cwd(), determinePath());
    const allEnums = {};

    const enumFiles = fg.sync('**/enums/*.enum.{ts,js}', {
      cwd: basePath,
      absolute: true,
    });

    for (const filePath of enumFiles) {
      const relativePath = path.relative(basePath, filePath);
      const parts = relativePath.split(path.sep);
      const moduleName = parts[0];

      const enumData = require(filePath);

      if (!allEnums[moduleName]) {
        allEnums[moduleName] = {};
      }

      Object.assign(allEnums[moduleName], enumData);
    }

    return allEnums;
  }
}
