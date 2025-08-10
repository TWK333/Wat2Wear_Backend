import { Injectable } from '@nestjs/common';
import * as path from 'path';
import * as fg from 'fast-glob';

@Injectable()
export class EnumsService {
  constructor() {}

  async getAllEnums() {
    // Always use dist/ for both dev and prod because:
    // - NestJS compiles TS to JS in dist/ even during development
    // - Node.js only runs the compiled JS files, never the original TS files
    const basePath = path.join(process.cwd(), 'dist');
    const allEnums = {};

    // Always look for compiled .js enum files (not .ts)
    const enumFiles = fg.sync('**/enums/*.enum.js', {
      cwd: basePath,
      absolute: true,
    });

    for (const filePath of enumFiles) {
      const relativePath = path.relative(basePath, filePath);
      const parts = relativePath.split(path.sep);
      const moduleName = parts[0]; // Get module name from folder structure

      // Use require for CommonJS compiled files
      const enumData = await require(filePath);

      if (!allEnums[moduleName]) {
        allEnums[moduleName] = {};
      }

      Object.assign(allEnums[moduleName], enumData);
    }

    return allEnums;
  }
}
